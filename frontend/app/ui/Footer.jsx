import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div>
            <Link href="/" className={styles.brand}>
              Furosity Edutech<span>.</span>
            </Link>
            <p className={styles.description}>
              Project-based IT courses and mentored internships for college students.
            </p>
          </div>
          <nav aria-label="Explore Furosity">
            <h2>Explore</h2>
            <Link href="/courses">Courses</Link>
            <Link href="/internships">Internships</Link>
            <Link href="/about">About Furosity</Link>
            <Link href="/#enquiry">Make an enquiry</Link>
          </nav>
          <nav aria-label="Student resources">
            <h2>Student resources</h2>
            <Link href="/learning">Learning at Furosity</Link>
            <Link href="/dashboard">Student portal</Link>
            <Link href="/register">Create an account</Link>
          </nav>
        </div>
        <p className={styles.legal}>© {new Date().getFullYear()} Furosity Edutech.</p>
      </div>
    </footer>
  );
}