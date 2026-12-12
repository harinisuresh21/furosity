import Link from "next/link";
import Icon from "./ui/Icon";
import Film from "./ui/Film";
import HomeContent from "./ui/HomeContent";
import Enquiry from "./ui/Enquiry";
import CourseFaq from "./ui/CourseFaq";
import StudentFeedback from "./ui/StudentFeedback";

export default function Home() {
  return (
    <>
    <section className="hero">
      <img
        className="hero-art"
        src="/media/student.webp"
        alt="Student taking notes in a spiral notebook"
        fetchPriority="high"
      />
      <div className="hero-copy">
        <h1>
          Explore all courses
          <br />
          in one place.
        </h1>
        <p className="intro">
          Build practical IT skills with courses
          <br className="desk-break" /> and internships for college students.
        </p>
        <div className="hero-actions">
          <Link className="button hero-cta" href="/courses">
            Explore courses <span className="arrow-disc">➜</span>
          </Link>
          <Film />
        </div>
        <ul className="benefits">
          <li>
            <Icon type="play" />
            Python, Generative AI and Cloud courses
          </li>
          <li>
            <Icon type="edit" />
            Hands-on projects and assignments
          </li>
          <li>
            <Icon type="mentor" />
            <Link href="/internships">Mentor support and internships</Link>
          </li>
        </ul>
      </div>
    </section>
    <HomeContent />
    <Enquiry />
    <StudentFeedback />
    <CourseFaq />
    </>
  );
}
