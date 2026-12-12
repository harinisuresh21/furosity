import Link from "next/link";
export const metadata = { title: "Learning" };
export default function Learning() {
  return (
    <section className="shell editorial">
      <div>
        <h1>Learning at Furosity</h1>
        <p className="lead">Build a project, one practical skill at a time.</p>
        <h2>From lesson to project</h2>
        <p>
          Choose a course, explore its syllabus and see the project you’ll work
          toward. Start with Python, build an AI assistant or take a web
          application to the cloud.
        </p>
        <div className="actions">
          <Link className="button" href="/courses">
            Explore courses →
          </Link>
          <Link href="/enquiry/demo">Book a demo →</Link>
        </div>
      </div>
      <img src="/media/python.webp" alt="Python project workspace" />
    </section>
  );
}
