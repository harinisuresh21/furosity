import { readApi } from "../lib/api";
import Catalog from "../ui/Catalog";
export const dynamic = "force-dynamic";
export const metadata = { title: "Explore courses" };
export default async function Courses() {
  const courses = await readApi("/courses");
  return (
    <div className="shell">
      <section className="catalog-intro">
        <div>
          <h1>Explore courses</h1>
          <p>Choose a project and start building your IT skills.</p>
        </div>
        <img src="/media/notebook.webp" alt="" />
      </section>
      <Catalog courses={courses} />
    </div>
  );
}
