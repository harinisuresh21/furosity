import hashlib
import hmac
import json
import os
import re
import secrets
from contextlib import asynccontextmanager
from pathlib import Path

import asyncpg
from fastapi import Depends, FastAPI, HTTPException, Request, Response
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

ROOT = Path(__file__).parent
COOKIE = "furosity_session"

@asynccontextmanager
async def lifespan(app):
    pool = await asyncpg.create_pool(os.environ["DATABASE_URL"], min_size=1, max_size=8)
    app.state.db = pool
    try:
        async with pool.acquire() as db, db.transaction():
            await db.execute("SELECT pg_advisory_xact_lock(91822138)")
            await db.execute((ROOT / "schema.sql").read_text(encoding="utf-8-sig"))
            for i, c in enumerate(json.loads((ROOT / "courses.json").read_text(encoding="utf-8-sig"))):
                await db.execute("""INSERT INTO courses VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
                    ON CONFLICT (slug) DO UPDATE SET position=EXCLUDED.position, image=EXCLUDED.image""", c["slug"], c["title"], c["topic"], c["level"],
                    c["summary"], c["project"], c["image"], json.dumps(c["outcomes"]), json.dumps(c["modules"]), i)
        yield
    finally:
        await pool.close()

app = FastAPI(title="Furosity Edutech API", lifespan=lifespan)

class Credentials(BaseModel):
    email: str = Field(min_length=3, max_length=254)
    password: str = Field(min_length=1, max_length=128)

class Registration(Credentials):
    name: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=10, max_length=128)

def digest(value):
    return hashlib.sha256(value.encode()).hexdigest()

def derive(password, salt):
    return hashlib.scrypt(password.encode(), salt=bytes.fromhex(salt), n=32768, r=8, p=1, maxmem=67108864).hex()

def course(row):
    result = dict(row)
    for key in ("modules", "outcomes"):
        result[key] = json.loads(result[key])
    return result

@app.get("/api/health")
async def health(req: Request):
    await req.app.state.db.fetchval("SELECT 1")
    return {"status":"ok"}

@app.get("/api/courses")
async def catalog(req: Request):
    return [course(row) for row in await req.app.state.db.fetch("SELECT * FROM courses ORDER BY position")]

@app.get("/api/courses/{slug}")
async def detail(slug: str, req: Request):
    row = await req.app.state.db.fetchrow("SELECT * FROM courses WHERE slug=$1", slug)
    if not row:
        raise HTTPException(404,"Course not found")
    return course(row)

async def account(req: Request):
    row = await req.app.state.db.fetchrow("""SELECT a.id,a.name,a.email,a.role FROM accounts a JOIN sessions s
      ON a.id=s.account_id WHERE s.token_hash=$1 AND s.expires_at>now()""", digest(req.cookies.get(COOKIE,"")))
    if not row:
        raise HTTPException(401,"Please sign in.")
    return dict(row)

async def issue(db, account_id, res):
    token = secrets.token_urlsafe(32)
    await db.execute("DELETE FROM sessions WHERE expires_at<=now()")
    await db.execute("INSERT INTO sessions VALUES ($1,$2,now()+interval '7 days')", digest(token), account_id)
    res.set_cookie(COOKIE, token, max_age=604800, httponly=True, samesite="lax",
                   secure=os.getenv("COOKIE_SECURE","false").lower()=="true",path="/")

@app.middleware("http")
async def protect_writes(req, call_next):
    if req.method=="POST" and req.headers.get("x-furosity-request")!="web":
        from fastapi.responses import JSONResponse
        return JSONResponse({"detail":"Invalid request"},status_code=403)
    res=await call_next(req)
    res.headers["Cache-Control"]="no-store"
    return res

@app.post("/api/register",status_code=201)
async def register(body: Registration, req: Request, res: Response):
    email=body.email.strip().lower()
    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+",email) or not body.name.strip():
        raise HTTPException(422,"Enter a name and valid email.")
    salt=secrets.token_hex(16)
    hashed=await run_in_threadpool(derive,body.password,salt)
    async with req.app.state.db.acquire() as db, db.transaction():
        uid=await db.fetchval("""INSERT INTO accounts(name,email,password_hash) VALUES($1,$2,$3)
              ON CONFLICT DO NOTHING RETURNING id""",body.name.strip(),email,salt+":"+hashed)
        if not uid:
            raise HTTPException(409,"This email already has an account. Please log in.")
        await issue(db,uid,res)
    return {"ok":True}

@app.post("/api/login")
async def login(body: Credentials, req: Request, res: Response):
    email=body.email.strip().lower()
    db=req.app.state.db
    key=digest(email)
    count=await db.fetchval("""INSERT INTO login_attempts AS x VALUES ($1,1,now()) ON CONFLICT(key) DO UPDATE
      SET failures=CASE WHEN x.since<now()-interval '10 minutes' THEN 1 ELSE x.failures+1 END,
      since=CASE WHEN x.since<now()-interval '10 minutes' THEN now() ELSE x.since END RETURNING failures""",key)
    if count>12:
        raise HTTPException(429,"Too many attempts. Try again in ten minutes.")
    row=await db.fetchrow("SELECT id,password_hash FROM accounts WHERE email=$1",email)
    salt,hashed=row["password_hash"].split(":") if row else ("00"*16,"00"*64)
    attempt=await run_in_threadpool(derive,body.password,salt)
    if not hmac.compare_digest(attempt,hashed) or not row:
        raise HTTPException(401,"Email or password is incorrect.")
    await db.execute("DELETE FROM login_attempts WHERE key=$1",key)
    await issue(db,row["id"],res)
    return {"ok":True}

@app.post("/api/logout")
async def logout(req: Request,res: Response):
    await req.app.state.db.execute("DELETE FROM sessions WHERE token_hash=$1",digest(req.cookies.get(COOKIE,"")))
    res.delete_cookie(COOKIE,path="/")
    return {"ok":True}

@app.post("/api/courses/{slug}/interest")
async def interest(slug:str,req:Request,user=Depends(account)):
    db=req.app.state.db
    if not await db.fetchval("SELECT 1 FROM courses WHERE slug=$1",slug):
        raise HTTPException(404,"Course not found")
    await db.execute("INSERT INTO course_interest(account_id,course_slug) VALUES($1,$2) ON CONFLICT DO NOTHING",user["id"],slug)
    return {"ok":True}

@app.get("/api/dashboard")
async def dashboard(req:Request,user=Depends(account)):
    db=req.app.state.db
    items=await db.fetch("""SELECT c.slug,c.title,c.image FROM courses c JOIN course_interest i ON i.course_slug=c.slug
                            WHERE i.account_id=$1 ORDER BY i.created_at DESC""",user["id"])
    result={"user":user,"courses":[dict(i) for i in items]}
    if user["role"]=="mentor":
        result["assignments"]=[dict(x) for x in await db.fetch("""SELECT c.title FROM courses c JOIN mentor_courses m
            ON m.course_slug=c.slug WHERE m.account_id=$1""",user["id"])]
    if user["role"]=="admin":
        result["overview"]=[dict(x) for x in await db.fetch("""SELECT title,count(i.account_id) AS interested
            FROM courses c LEFT JOIN course_interest i ON c.slug=i.course_slug GROUP BY c.slug ORDER BY c.position""")]
    return result

class Enquiry(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    email: str = Field(min_length=3, max_length=254)
    phone: str = Field(min_length=7, max_length=32)
    course_slug: str = Field(min_length=1, max_length=120)
    message: str = Field(default="", max_length=2500)


@app.post("/api/enquiries", status_code=201)
async def submit_enquiry(body: Enquiry, req: Request):
    name, email, phone = body.name.strip(), body.email.strip(), body.phone.strip()
    if not name or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", email):
        raise HTTPException(422, "Enter a name and valid email")
    if not re.fullmatch(r"\+?[0-9 ()-]+", phone) or not 7 <= sum(c.isdigit() for c in phone) <= 15:
        raise HTTPException(422, "Enter a valid phone number")
    result = await req.app.state.db.fetchval(
        """INSERT INTO enquiries(name,email,topic,message,phone,course_slug)
           SELECT $1,$2,'Courses',$3,$4,slug FROM courses WHERE slug=$5 RETURNING id""",
        name, email, body.message.strip(), phone, body.course_slug,
    )
    if result is None:
        raise HTTPException(422, "Choose an available course")
    return {"ok": True}
