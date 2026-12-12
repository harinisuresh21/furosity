import styles from "./Course.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { readApi } from "../../lib/api";
import CourseRequest from "../../ui/CourseRequest";
export const dynamic = "force-dynamic";
export default async function Course({ params }) {
  const { slug } = await params;
  const c = await readApi("/courses/" + encodeURIComponent(slug));
  if (!c) notFound();
  return (
    <div className="shell detail">
      <p className="breadcrumb">
        <Link href="/courses">Courses</Link>　/　{c.title}
      </p>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <span className={styles.level}>{c.level}</span>
          <h1>{c.title}</h1>
          <p className="lead">
            {slug === "python-programming"
              ? "Learn Python by building a script that organizes your files."
              : c.summary}
          </p>
          <a className={styles.jump} href="#course-syllabus">View syllabus <span aria-hidden="true">↓</span></a>
        </div>
        <div className={styles.figure}><img className={styles.art} src={"/media/" + c.image + ".webp"} alt={c.title + " project illustration"} /></div>
      </header>
      <div className={styles.body}>
        <section>
          <h2>What you’ll learn</h2>
          <ul className="outcomes">
            {c.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <aside className={"project " + styles.project}>
            <h2>Your course project</h2>
            <p>{c.project}</p>
            <Link className="button wide" href={"/enquiry/enroll?course=" + encodeURIComponent(slug)}>Enroll now →</Link>
          </aside>
        </section>
        <section>
          <h2 id="course-syllabus">Course syllabus</h2>
          <div className="syllabus">
            {c.modules.slice(0, 4).map(([t, d]) => (
              <details key={t}>
                <summary>{t}</summary>
                <p>{d}</p>
              </details>
            ))}
          </div>
          <CourseRequest course={{ slug: c.slug, title: c.title }} />
        </section>
      </div>
    </div>
  );
}
