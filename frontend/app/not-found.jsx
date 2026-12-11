import Link from "next/link";
export default function Missing() {
  return (
    <section className="shell simple">
      <h1>Page not found</h1>
      <Link className="button" href="/courses">
        Explore courses →
      </Link>
    </section>
  );
}
