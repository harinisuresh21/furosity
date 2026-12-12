import Link from "next/link";
import styles from "./CourseFaq.module.css";

const questions = [
  [
    "Can I see a demo before enrolling?",
    "Yes. Choose Book a demo, select a course and share your contact details. The Furosity team will get in touch to arrange the session."
  ],
  [
    "Will I work on a project?",
    "Yes. Python learners can build a file organiser, while full stack learners build a campus events app. Each course page describes its project and the skills you’ll practise."
  ],
  [
    "Are classes online?",
    "Furosity is fully remote. You join live classes with an instructor and practise through guided labs, assignments and projects."
  ],
  [
    "How many students are in a batch?",
    "Live group classes have up to 12 students. You can also ask about personal one-to-one training if you prefer individual feedback and mutually agreed timings."
  ],
  [
    "How do I choose a course if I’m new to coding?",
    "Start with the level, project and syllabus on each course page. If you’re unsure, tell us what you’ve studied and what you’d like to build in your course enquiry."
  ],
  [
    "What are the fees and course duration?",
    "These depend on the course and training format. Request the full syllabus and ask the team for the fee, schedule and available payment options before enrolling."
  ],
  [
    "Can working professionals join?",
    "Yes. Furosity teaches students, graduates and working professionals. Ask about class timings and the expected practice hours so you can plan around work."
  ],
  [
    "Do you offer internships or interview preparation?",
    "Mentored internship openings have their own eligibility and selection criteria. Career-based programs focus on projects and portfolios. Ask the team which interview preparation options are available for your program."
  ],
  [
    "How do I get student portal access?",
    "Send an enrollment enquiry for your course. The team will contact you about the next steps and provide portal credentials once you’re enrolled."
  ]
];

export default function CourseFaq() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently asked questions</h2>
      <div className={styles.columns}>
        {[questions.slice(0, 5), questions.slice(5)].map(column => (
          <div key={column[0][0]}>{column.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}</div>
        ))}
      </div>
      <Link href="/#enquiry">Ask the Furosity team →</Link>
    </section>
  );
}
