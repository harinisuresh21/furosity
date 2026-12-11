import Link from "next/link";
import styles from "./HomeContent.module.css";

const projects = [
  {
    title: "Python Programming",
    slug: "python-programming",
    image: "python",
    description: "Turn a folder of mixed files into an organized library. Write a Python script that groups files by type, then test it on sample data.",
  },
  {
    title: "Generative AI",
    slug: "generative-ai",
    image: "genai",
    description: "Build a study assistant that answers questions from your course notes. Test its answers against the source material to see where it needs work.",
  },
  {
    title: "Cloud Computing",
    slug: "cloud-computing",
    image: "cloud",
    description: "Take a small web app from your laptop to the cloud. Configure its environment, deploy it and use logs to check that it’s running.",
  },
];

export default function HomeContent() {
  return (
    <div className={styles.content}>
      <section className={styles.courses} aria-labelledby="project-heading">
        <div className={styles.sectionHead}>
          <div>
            <h2 id="project-heading">Find your first course project</h2>
            <p>Choose a course by what you’d like to build.</p>
          </div>
          <Link className={styles.textLink} href="/courses">Browse all courses <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.cards}>
          {projects.map((project) => (
            <article className={styles.card} key={project.slug}>
              <img className={styles.thumb} src={`/media/${project.image}.webp`} alt="" loading="lazy" width="450" height="288" />
              <div className={styles.cardCopy}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Link className={styles.textLink} href={`/courses/${project.slug}`} aria-label={`View ${project.title} syllabus`}>View syllabus <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.internships} aria-labelledby="internship-heading">
        <div>
          <h2 id="internship-heading">Mentored internships</h2>
          <p>Work through an IT project with a mentor. Use the project brief to plan your tasks, share your work at each milestone and revise it with feedback.</p>
          <Link className="button" href="/internships">Explore internships <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.application}>
          <h3>Before you apply</h3>
          <dl>
            <dt>Project brief</dt><dd>See what you’ll build and what you’re expected to deliver.</dd>
            <dt>Eligibility and timing</dt><dd>Check the skills, weekly hours and dates against your college schedule.</dd>
            <dt>Application details</dt><dd>Review the requested materials and selection steps for the opening.</dd>
          </dl>
        </div>
      </section>

      <section className={styles.about} aria-labelledby="about-heading">
        <h2 id="about-heading">About Furosity Edutech</h2>
        <div>
          <p>Furosity Edutech helps college students put IT concepts into practice. Our courses guide you toward a working project, while our internships give selected students experience working to a brief with a mentor.</p>
          <Link className={styles.textLink} href="/about">More about Furosity <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}