import about from "./About.module.css";
import Link from "next/link";
import styles from "./HomeContent.module.css";

const projects = [
  {
    title: "Python Programming",
    slug: "python-programming",
    image: "courses/python-programming",
    description: "Turn a folder of mixed files into an organized library. Write a Python script that groups files by type, then test it on sample data.",
  },
  {
    title: "Generative AI",
    slug: "generative-ai",
    image: "courses/generative-ai",
    description: "Build a study assistant that answers questions from your course notes. Test its answers against the source material to see where it needs work.",
  },
  {
    title: "Full Stack Development",
    slug: "full-stack-development",
    image: "courses/full-stack-development",
    description: "Build a campus events app with a responsive calendar, an API and a PostgreSQL database for registrations.",
  },
];

export default function HomeContent() {
  return (
    <div className={styles.content}>
      <section className={styles.path} id="growth-path" aria-labelledby="growth-heading">
        <h2 id="growth-heading">Your growth starts with <em>a path.</em></h2>
        <ol className={styles.stops}>
          {[
            ["plan", "Choose a direction", "Pick a subject that helps you build something you care about."],
            ["practice", "Practice a skill", "Try a small task, check the result and refine your approach."],
            ["build", "Build a project", "Bring your skills together in an app, an AI assistant or a network."],
            ["share", "Show your work", "Share a demo and explain the decisions that shaped it."],
          ].map(([photo, title, copy], index) => (
            <li key={photo}>
              <article className={styles.print}>
                <img src={`/media/path/${photo}.webp`} alt="" width="600" height="400" loading="lazy" />
                <div><h3><span>0{index + 1}</span>{title}</h3><p>{copy}</p></div>
              </article>
            </li>
          ))}
        </ol>
      </section>
      <section className={styles.reasons} id="why-furosity" aria-labelledby="why-title">
        <div className={styles.scene}>
          <h2 id="why-title" className={styles.question}>Why <em>Furo?</em></h2>
          <div className={styles.constellation}>
            <svg viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
              {[[162, 92], [638, 92], [162, 308], [638, 308]].map(([x, y]) => (
                <g key={x + "-" + y}>
                  {Array.from({ length: 13 }, (_, i) => (
                    <path key={i} d={`M400 200 Q${(400+x)/2} ${y + (i-6)*10} ${x} ${y}`} />
                  ))}
                </g>
              ))}
            </svg>
            <div className={styles.student}><img src="/media/student.webp" alt="A Furosity learner" /></div>
            {[
              ["1. Learn by building", "Every course ends with a real project you can show. No theory-only learning — you leave with working work in your portfolio."],
              ["2. Mentor-guided feedback", "Get regular feedback from mentors as you build. Fix mistakes early and improve with guidance, not alone."],
              ["3. Clear, practical path", "Structured learning focused on what actually matters for the role. You know exactly what you’re building and why it counts."],
              ["4. Skills you can demonstrate", "Finish with tangible work you can explain and show. Build confidence through real output, not just completed lessons."],
            ].map(([title, description]) => <div key={title} className={styles.career}><strong>{title}</strong><span>{description}</span></div>)}
          </div>
          <p className={styles.caption}>Build the skills behind <em>your next role.</em></p>
        </div>
      </section>
      <section className={styles.courses} aria-labelledby="project-heading">
        <div className={styles.sectionHead}>
          <div>
            <h2 id="project-heading">Find your first course project</h2>
            <p>Choose a course by what you’d like to build.</p>
          </div>
          <Link className={styles.textLink} href="/courses">Explore all 11 courses <span aria-hidden="true">→</span></Link>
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

      <section id="experts" className={styles.experts} aria-labelledby="experts-heading">
        <div className={styles.expertIntro}>
          <h2 id="experts-heading">Meet the course mentors</h2>
          <p>Sample mentor profiles from the Furosity course catalog.</p>
        </div>
        <div className={styles.expertGrid}>
          {[
            ["ananya", "Ananya Rao", "Python & Automation Mentor", "Practice turning a repetitive task into a Python script, then test it with real files.", "python-programming"],
            ["arjun", "Arjun Menon", "Generative AI Mentor", "Design prompts for a study assistant and check its answers against your source material.", "generative-ai"],
            ["meera", "Meera Shah", "Cloud Engineering Mentor", "Take a web app through deployment and use its logs to diagnose a failed release.", "cloud-computing"],
          ].map(([photo, name, role, focus, slug]) => (
            <article className={styles.expertCard} key={photo}>
              <img src={`/media/${photo}.webp`} width="480" height="480" loading="lazy" alt="" />
              <div><h3>{name}</h3><strong>{role}</strong><p>{focus}</p>
                <Link className={styles.textLink} href={`/courses/${slug}`} aria-label={`Explore the course for ${role}`}>Explore course <span aria-hidden="true">→</span></Link>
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

      <section className={about.spread} aria-labelledby="about-heading">
        <div className={about.cover}>
          <img src="/media/path/build.webp" alt="" loading="lazy" />
          <h2 id="about-heading" className={about.title}>About Furosity Edutech</h2>
        </div>
        <div className={about.copy}>
          <h3 className={about.motto}>Learn the concept. <em>Build the answer.</em></h3>
          <p>Furosity is an IT education company for college students who want to put what they learn to use. A question from campus can become the start of a project. Could a Python script organise a semester of scattered files? Could an AI assistant help you find an answer in your own lecture notes?</p>
          <p>Our courses give you the foundations to try an idea, the practice to test it and the language to explain how it works. In mentored internships, selected students take that process further by working to a brief and revising their projects with feedback.</p>
          <Link className={styles.textLink} href="/about">More about Furosity <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}