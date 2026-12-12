import Link from "next/link";
import styles from "../ui/About.module.css";

export const metadata = { title: "About Furosity" };

export default function About() {
  return (
    <>
      <section className={styles.spread}>
        <div className={styles.cover}>
          <img src="/media/path/build.webp" alt="" />
          <h1 className={styles.title}>About Furosity</h1>
        </div>
        <div className={styles.copy}>
          <h2 className={styles.motto}>Learn the concept. <em>Build the answer.</em></h2>
          <p>Furosity Edutech helps college students learn the craft of working with technology. We bring project-based IT courses and mentored internships together so students can follow an idea from the first question to a working result.</p>
        </div>
      </section>
      <div className={styles.chapters}>
        <section className={styles.chapter}>
          <h2>A lesson begins with a question</h2>
          <div><p>Imagine building an app for your college festival. What should happen when the last seat at an event is taken? That one question gives you a reason to learn about forms, databases and how the two communicate. It also gives you a concrete way to test your work.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Follow the part that interests you</h2>
          <div><p>If you enjoy making things run, explore Python automation or full stack development. If you want to understand what happens behind the screen, study how networks carry traffic and how security teams protect systems. In our AI courses, you can explore how a model produces an answer and how to check whether it deserves your trust.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Make your thinking visible</h2>
          <div><p>A demo shows what you built. The story behind it shows what you learned. We encourage students to keep the failed test, the revised sketch and the note explaining why the second approach worked. Those details help you discuss your work with a mentor, a teammate or an interviewer.</p>
        <p>Our mentored internships give selected students a project brief, milestones and feedback. Each opportunity lists its own eligibility criteria and selection process.</p></div>
        </section>
        <div className="actions">
          <Link href="/courses" className="button">
            Explore courses →
          </Link>
          <Link href="/internships">View internships →</Link>
        </div>
      </div>
    </>
  );
}
