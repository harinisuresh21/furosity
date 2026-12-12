import Link from "next/link";
import { readApi } from "../lib/api";
import Catalog from "../ui/Catalog";
import styles from "./CatalogIntro.module.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Explore courses" };

export default async function Courses() {
  const courses = await readApi("/courses");
  const featured = courses.find(course => course.slug === "generative-ai") ?? courses[0];
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <h1>Find your next <em>course.</em></h1>
          <p>Choose what you want to build, from a Python file organiser to your own AI study assistant.</p>
          <a className={styles.browse} href="#course-library">Browse courses ↓</a>
        </div>
        {featured && <Link className={styles.feature} href={"/courses/" + featured.slug}>
          <img src={"/media/" + featured.image + ".webp"} alt="" fetchPriority="high" />
          <span><small>Featured course</small><strong>{featured.title}</strong></span>
          <b aria-hidden="true">↗</b>
        </Link>}
      </header>
      <Catalog courses={courses} />
    </div>
  );
}
