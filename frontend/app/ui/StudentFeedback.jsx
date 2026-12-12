import styles from "./StudentFeedback.module.css";

const examples = [
  { name: "Kavya R.", initials: "KR", course: "Python Programming", rating: 5, color: "#376859", text: "I took Python Programming at Furosity because I wanted to automate something I did every week. My first script sorted my lecture notes, but it also moved files I wanted to keep. My mentor helped me turn that mistake into a test case. Now I can explain each rule in my script and check it safely on a sample folder." },
  { name: "Arjun M.", initials: "AM", course: "Full Stack Development", rating: 4, color: "#705287", text: "In Furosity’s Full Stack Development course, I built a registration page for a campus event. Seeing a name travel from my React form through the API into PostgreSQL made the frontend and backend finally click. I needed extra practice with validation, and reviewing a duplicate registration with my trainer helped me understand where that check belonged." },
  { name: "Nila S.", initials: "NS", course: "Generative AI", rating: 5, color: "#936039", text: "The most memorable part of Generative AI at Furosity was watching my study assistant give a convincing wrong answer. My mentor asked me to find the sentence in my notes that supported it. I started keeping a set of questions to test after every change. That gave me a much better way to judge whether my assistant was improving." },
  { name: "Rohan P.", initials: "RP", course: "CCNA & Networking", rating: 4, color: "#416489", text: "Before Furosity’s CCNA & Networking course, I could memorise a gateway definition but struggled to troubleshoot a connection. In the campus network exercise, I traced a packet and found that one device had the wrong gateway. I would have liked another lab like that. It was the first time I could explain exactly why two machines couldn’t communicate." },
  { name: "Megha K.", initials: "MK", course: "Cloud Computing", rating: 5, color: "#945369", text: "In Furosity’s Cloud Computing course, deploying a Linux web app was the part I looked forward to most. When the page didn’t load, my mentor walked me through reading the logs and checking the configuration. Writing down those checks helped me repeat the deployment on my own and gave me something concrete to discuss in an interview." },
];

export default function StudentFeedback() {
  return (
    <section id="student-feedback" className={styles.section} aria-labelledby="feedback-heading">
      <h2 id="feedback-heading">Student feedback</h2>
      <p className={styles.note}>Five fictional examples preview how student reviews will appear here.</p>
      <div className={styles.grid}>
        {examples.map(({name, initials, course, rating, color, text}) => (
          <article key={course} className={styles.card}>
            <header className={styles.byline}>
              <span aria-hidden="true" style={{backgroundColor: color}} className={styles.avatar}>{initials}</span>
              <div><h3>{name}</h3><span>{course}</span></div>
            </header>
            <div className={styles.rating} role="img" aria-label={rating + " out of 5 stars"}>
              <span aria-hidden="true">{"★".repeat(rating)}<i>{"☆".repeat(5 - rating)}</i></span>
            </div>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
