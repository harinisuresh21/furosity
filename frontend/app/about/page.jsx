import Link from "next/link";
import styles from "./AboutPage.module.css";

export const metadata = { title: "About Furosity" };

export default function About() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div><h1>About <em>Furosity.</em></h1><h2>Your ambition. Our expertise.<br />A future in technology.</h2>
          <a href="#our-story">Read our story ↓</a>
        </div>
        <img src="/media/path/build.webp" alt="" fetchPriority="high" />
      </header>
      <section className={styles.story} id="our-story">
        <div><h2>Our story</h2><blockquote>“What have you actually built?”</blockquote></div>
        <div><p>Furosity is a fully remote technology education institute for students, graduates and working professionals. Personalised mentorship, live interactive classes and hands-on projects help you turn curiosity into technical expertise, whether you’re writing your first line of code, securing a cloud environment or building an AI agent.</p><p>That interview question shaped Furosity. Learners need room to experiment, make mistakes and get feedback while working on something they can call their own. Our aim is for you to finish with work you can demonstrate and the confidence to explain how it works.</p></div>
      </section>
      <div className={styles.pair}>
        <section><h2>Our mission</h2><p>To make practical, high-quality technology education accessible and affordable across locations and educational backgrounds.</p></section>
        <section><h2>Our vision</h2><p>To become a globally trusted learning institution that brings talent, innovation and opportunity together.</p></section>
      </div>
      <section className={styles.teaching}>
        <h2>What we teach</h2>
        <div className={styles.subjects}>
          {[
            ["generative-ai", "Artificial intelligence", "Design agents, automation workflows and models. Learn how AI systems are trained, tested and deployed."],
            ["cybersecurity", "Cybersecurity", "Practise security operations, ethical hacking fundamentals, digital forensics, cloud security and risk assessment."],
            ["full-stack-development", "Software & web development", "Connect Python, JavaScript, React, Django and Node.js with databases and APIs."],
            ["ai-workflows", "Data science & engineering", "Explore predictive models and build pipelines that turn raw information into useful insights."],
          ].map(([image, title, description]) => (
            <article key={title}><img src={`/media/courses/${image}.webp`} alt="" loading="lazy" /><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>
      <section className={styles.workshop}>
        <img src="/media/path/practice.webp" alt="" loading="lazy" />
        <div><h2>Why learn with Furosity?</h2><p>You can ask questions directly, get personal feedback and start building from day one. Exercises, labs and assignments lead into projects with requirements, deadlines, documentation, tests and code reviews. The result is a portfolio that shows your decisions as well as your finished work.</p><p>Live remote teaching makes that experience available from home. Before you choose a program, review its syllabus, pricing, flexible payment options and learning plan with the team.</p></div>
      </section>
      <div className={styles.options}>
        <section><h2>Two learning paths</h2><p>Skill-based courses are short-term programs focused on a specific technology. You practise through assignments, a project and practical assessments.</p><p>Career-based programs follow a roadmap from foundations to advanced work. Multiple projects, technical mentorship and portfolio development prepare you to explain your skills. Ask about the career and interview support available for your chosen program.</p></section>
        <section><h2>Choose how you learn</h2><p>Personal one-to-one training gives you a dedicated instructor, mutually agreed class times, individual project guidance and personalised feedback.</p><p>Live group training follows the same curriculum in batches of up to 12. Scheduled classes combine peer discussion with guided practical sessions.</p></section>
      </div>
      <section className={styles.journey}><h2>Your learning journey</h2>
        <ol>{[
          ["Discover", "Choose a technology or career path that fits your goals."],
          ["Learn", "Explore the foundations through live demonstrations and discussion."],
          ["Practise", "Test one skill at a time in a guided lab."],
          ["Build", "Bring those skills together in a complete project."],
          ["Demonstrate", "Present your work, complete assessments and get mentor feedback."],
          ["Advance", "Share your portfolio as you prepare for internships, interviews or freelance work."],
        ].map(([step, detail]) => <li key={step}><h3>{step}</h3><p>{detail}</p></li>)}</ol>
      </section>
      <div className={styles.options}>
        <section><h2>Skill Passport <small>Planned</small></h2><p>Furosity plans to bring verified course completion, technical skills, completed projects, assessment results, mentor feedback and portfolio links into one shareable profile. The aim is to help employers and collaborators see the work behind each skill.</p></section>
        <section><h2>Our core values</h2><p>Accessibility means opening learning to people across locations and backgrounds. Excellence means holding teaching and assessment to high standards. Integrity means communicating clearly about pricing, programs and outcomes.</p><p>Innovation keeps the curriculum current. Accountability means taking responsibility for the learning experience. Student success means making each learner’s development a priority, whether they are exploring a first career, changing industries or building a product.</p></section>
      </div>
      <nav className={styles.actions} aria-label="Explore Furosity"><Link className="button" href="/courses">Explore courses →</Link><Link href="/#enquiry">Speak with our team →</Link></nav>
    </div>
  );
}
