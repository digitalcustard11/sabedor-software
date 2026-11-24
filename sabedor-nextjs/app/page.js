import Link from "next/link";
import DemoButton from "@/components/DemoButton";
import { getCourses } from "@/lib/data";
import { highlights, areas, mission } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function Home() {
  const courses = (await getCourses()).filter((c) => c.duration);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Learn to build software. Then get placed.</h1>
            <p className="lead">
              Join Sabedor for software development, web development, Android app development and job-oriented training in Nashik. Courses are flexible and start every month.
            </p>
            <div className="row">
              <DemoButton>Book a free demo</DemoButton>
              <Link href="/courses" className="btn ghost">See all courses</Link>
            </div>
          </div>
          {courses.length > 0 && (
            <aside className="board" aria-label="Course durations">
              <h2>Courses and duration</h2>
              <ul>
                {courses.slice(0, 8).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses#${c.slug}`}>{c.title}</Link>
                    <span>{c.duration}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>

      <section className="section">
        <div className="wrap three">
          {highlights.map((h) => (
            <div key={h.title}>
              <h2>{h.title}</h2>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="title">What would you like to be?</h2>
          <p className="sub">Sabedor Software India delivers quality base knowledge for students, at reasonable cost and better than your expectations.</p>
          <div className="grid4">
            {areas.map((a) => (
              <div className="card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="title">Why Sabedor?</h2>
          </div>
          <div>
            <p>We at Sabedor Software provide high quality education, guidance, training and development for college students and working professionals.</p>
            <p>Sabedor Software India (SSI), in Nashik, was established in March 2012. The aim of the business was to become one of the leading training solution providers in Nashik. We offer a state-of-the-art learning facility in the heart of the city. All courses are flexible and start every month. We provide 100% placement assistance to our students.</p>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <h2 className="title">Our mission</h2>
          <div className="three">
            {mission.map((m) => (
              <div key={m.title}>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta">
        <div className="wrap row between">
          <h2>Your future begins here. Try a class for free.</h2>
          <DemoButton>Book a free demo</DemoButton>
        </div>
      </section>
    </>
  );
}
