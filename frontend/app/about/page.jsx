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
          <h2 className={styles.motto}>Your ambition. Our expertise. <em>A future in technology.</em></h2>
          <p>Furosity is a fully remote technology education institute for students, graduates and working professionals. Personalised mentorship, live interactive classes and hands-on projects help you turn curiosity into technical expertise, whether you’re writing your first line of code, securing a cloud environment or building an AI agent.</p>
        </div>
      </section>
      <div className={styles.chapters}>
        <section className={styles.chapter}>
          <h2>Our story</h2>
          <div><p>“What have you actually built?” That interview question shaped Furosity. Learners need room to experiment, make mistakes and get feedback while working on something they can call their own. Our aim is for you to finish with work you can demonstrate and the confidence to explain how it works.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Our mission and vision</h2>
          <div><p>Our mission is to make practical, high-quality technology education accessible and affordable across locations and educational backgrounds. Our vision is a globally trusted learning institution that brings talent, innovation and opportunity together.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>What we teach</h2>
          <div><p>Artificial intelligence and generative AI cover applications, agents, automation workflows and how models are trained, evaluated and deployed. Cybersecurity covers security operations, ethical hacking fundamentals, digital forensics, cloud security, risk and defensive practice.</p><p>Software and web development connect Python, JavaScript, React, Django and Node.js with databases and APIs. Data science and engineering explore predictive models, data pipelines and how to turn raw information into useful insights.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Why learn with Furosity?</h2>
          <div><p>You can ask questions directly, get personal feedback and start building from day one. Exercises, labs and assignments lead into projects with requirements, deadlines, documentation, tests and code reviews. The result is a portfolio that shows your decisions as well as your finished work.</p><p>Live remote teaching makes that experience available from home. Before you choose a program, review its syllabus, pricing, flexible payment options and learning plan with the team.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Two learning paths</h2>
          <div><p>Skill-based courses are short-term programs focused on a specific technology. You practise through assignments, a project and practical assessments.</p><p>Career-based programs follow a roadmap from foundations to advanced work. Multiple projects, technical mentorship and portfolio development prepare you to explain your skills. Ask about the career and interview support available for your chosen program.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Choose how you learn</h2>
          <div><p>Personal one-to-one training gives you a dedicated instructor, mutually agreed class times, individual project guidance and personalised feedback.</p><p>Live group training follows the same curriculum in batches of up to 12. Scheduled classes combine peer discussion with guided practical sessions.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Your learning journey</h2>
          <div><p>Discover a learning path that fits your goals. Learn the foundations through live demonstrations and discussion. Practise in guided labs, then build a complete project.</p><p>Demonstrate what you learned through presentations, practical assessments and mentor feedback. Advance by sharing your portfolio as you prepare for internships, interviews, freelance work or your next technical challenge.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Skill Passport · Planned</h2>
          <div><p>Furosity plans to bring verified course completion, technical skills, completed projects, assessment results, mentor feedback and portfolio links into one shareable profile. The aim is to help employers and collaborators see the work behind each skill.</p></div>
        </section>
        <section className={styles.chapter}>
          <h2>Our core values</h2>
          <div><p>Accessibility means opening learning to people across locations and backgrounds. Excellence means holding teaching and assessment to high standards. Integrity means communicating clearly about pricing, programs and outcomes.</p><p>Innovation keeps the curriculum current. Accountability means taking responsibility for the learning experience. Student success means making each learner’s development a priority, whether they are exploring a first career, changing industries or building a product.</p></div>
        </section>
        <div className="actions">
          <Link href="/courses" className="button">
            Explore courses →
          </Link>
          <Link href="/#enquiry">Speak with our team →</Link>
        </div>
      </div>
    </>
  );
}
