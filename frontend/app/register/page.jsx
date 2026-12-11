import Account from "../ui/Account";
export const metadata = { title: "Get started" };
export default async function Register({ searchParams }) {
  const { course } = await searchParams;
  return <Account register course={typeof course === "string" ? course : ""} />;
}
