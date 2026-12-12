import Link from "next/link";
import { notFound } from "next/navigation";
import { readApi } from "../../lib/api";
import CourseRequest from "../../ui/CourseRequest";
import Interest from "../../ui/Interest";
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
      <div className="detail-grid">
        <div>
          <h1>{c.title}</h1>
          <p className="lead">
            {slug === "python-programming"
              ? "Learn Python by building a script that organizes your files."
              : c.summary}
          </p>
          <span className="level">{c.level}</span>
          <h2>What you’ll learn</h2>
          <ul className="outcomes">
            {c.outcomes.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
          <h2>Course syllabus</h2>
          <div className="syllabus">
            {c.modules.slice(0, 4).map(([t, d]) => (
              <details key={t}>
                <summary>{t}</summary>
                <p>{d}</p>
              </details>
            ))}
          </div>
          <CourseRequest course={{ slug: c.slug, title: c.title }} />
        </div>
        <aside className="project">
          <img
            src={"/media/" + c.image + ".webp"}
            alt={c.title + " project illustration"}
          />
          <h2>Your course project</h2>
          <p>{c.project}</p>
          <Interest slug={slug} />
        </aside>
      </div>
    </div>
  );
}
