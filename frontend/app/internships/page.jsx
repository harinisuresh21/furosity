import Link from "next/link";
export const metadata = { title: "Internships" };
export default function Internships() {
  return (
    <section className="shell simple">
      <h1>Mentored internships</h1>
      <p className="lead">Apply your IT skills to a supervised project.</p>
      <h2>Open opportunities</h2>
      <div className="empty">
        <h3>No open internships yet</h3>
        <p>
          When an opening is published, you’ll find the project brief,
          eligibility and application details here.
        </p>
        <Link href="/courses" className="button">
          Explore courses →
        </Link>
      </div>
    </section>
  );
}
