import Link from "next/link";
export const metadata = { title: "About" };
export default function About() {
  return (
    <section className="shell editorial">
      <div>
        <h1>About Furosity</h1>
        <p className="lead">Practical IT education for college students.</p>
        <p>
          Furosity Edutech brings project-based courses and mentored internships
          together. Students can explore Python, Generative AI and Cloud
          Computing through assignments built around everyday technical
          problems.
        </p>
        <h2>Hands-on experience</h2>
        <p>
          Our internship program focuses on supervised project work, feedback
          and milestones. Each opportunity has its own eligibility criteria and
          selection process.
        </p>
        <div className="actions">
          <Link href="/courses" className="button">
            Explore courses →
          </Link>
          <Link href="/internships">View internships →</Link>
        </div>
      </div>
      <img
        className="about-image"
        src="/media/student.webp"
        alt="Student writing project notes"
      />
    </section>
  );
}
