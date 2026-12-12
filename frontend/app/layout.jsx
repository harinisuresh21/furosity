import "./site.css";
import FirstVisitDemo from "./ui/FirstVisitDemo";
import PaperPlane from "./ui/PaperPlane";
import Header from "./ui/Header";
import Footer from "./ui/Footer";
export const metadata = {
  title: {
    default: "Furosity Edutech | Courses and internships",
    template: "%s | Furosity Edutech",
  },
  description:
    "Build practical IT skills with project-based courses and mentored internships for college students.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <PaperPlane />
        <FirstVisitDemo />
      </body>
    </html>
  );
}
