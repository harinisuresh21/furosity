import Account from "../ui/Account";
export const metadata = { title: "Login" };
export default async function Login({ searchParams }) {
  const { course } = await searchParams;
  return <Account course={typeof course === "string" ? course : ""} />;
}
