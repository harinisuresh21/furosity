import { notFound } from "next/navigation";
import Enquiry from "../../ui/Enquiry";

export default async function Admissions({ params, searchParams }) {
  const { intent } = await params;
  const { course } = await searchParams;
  if (intent !== "demo" && intent !== "enroll") notFound();
  return <Enquiry key={intent} intent={intent === "demo" ? "Demo" : "Enrollment"} initialSlug={typeof course === "string" ? course : ""} />;
}
