import Link from "next/link";
import DemoButton from "@/components/DemoButton";
import { getCourses } from "@/lib/data";
import { highlights, areas, mission, site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function Home() {
  const courses = await getCourses();
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Learn to build modern software. Then get placed.</h1>
            <p className="lead">
              Join Sabedor Software for job-oriented training in .NET FullStack, Fullstack Java, Manual & Automation Testing, Python Full Stack, AI, Android, Data Analytics, and Data Science. Hands-on internships on 3 live projects + 7 free placement workshops.
            </p>
            <div className="row">
              <DemoButton>Book a free demo</DemoButton>
              <Link href="/courses" className="btn ghost">Explore All Syllabuses</Link>
            </div>

            <div style={{ marginTop: "1.5rem", display: "flex", gap: "1.2rem", flexWrap: "wrap", fontSize: "0.92rem" }}>
              <span>📞 Reception: <a href="tel:+919225360135" style={{ fontWeight: 600 }}>9225360135</a></span>
              <span>📞 Admin: <a href="tel:+919168187135" style={{ fontWeight: 600 }}>9168187135</a></span>
              <span>📞 HR: <a href="tel:+918421857135" style={{ fontWeight: 600 }}>8421857135</a></span>
            </div>
          </div>

          {courses.length > 0 && (
            <aside className="board" aria-label="Course training programs">
              <h2>Training Programs & Tracks</h2>
              <ul>
                {courses.slice(0, 9).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/courses#${c.slug}`}>{c.title}</Link>
                    <span>{c.badge || c.duration || "Details"}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "0.75rem", textAlign: "right" }}>
                <Link href="/courses" style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--accent, #e67e22)" }}>
                  View all {courses.length} courses & workshops &rarr;
                </Link>
              </div>
            </aside>
          )}
        </div>
      </section>

      {/* Free Workshops Banner */}
      <section style={{ background: "linear-gradient(90deg, #1e3a8a, #047857)", color: "#fff", padding: "1.5rem 0" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h3 style={{ margin: 0, color: "#fef08a", fontSize: "1.25rem" }}>🔥 7 Free Placement Workshops Included</h3>
            <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.95rem", color: "#e2e8f0" }}>
              Maths Aptitude • Agile Scrum • JIRA Tool • SQL Server/MySQL • Business Email • GIT-GITHUB • CI-CD Pipeline
            </p>
          </div>
          <Link href="/courses#free-workshops" className="btn" style={{ background: "#fef08a", color: "#1e293b", fontWeight: 700 }}>
            Check Workshop Details
          </Link>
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
          <h2 className="title">What would you like to master?</h2>
          <p className="sub">
            Sabedor Software delivers in-depth industry-oriented syllabus designed to take students from basics to production-ready professionals.
          </p>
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
            <h2 className="title">Why Sabedor Software?</h2>
          </div>
          <div>
            <p>
              We at Sabedor Software provide high-quality education, technical guidance, live-project training and career development for college students and working professionals.
            </p>
            <p>
              Sabedor Software India-SSI, in Nashik was established on March 2012. The aim of the business was to become one of the leading training solutions providers in Nashik . We offer a state of the art learning facility in the heart of City. All courses are flexible and start every Month. We Provide 100% placement assistance to our students.
            </p>
            <div style={{ marginTop: "1rem" }}>
              <strong>Official Channels:</strong>
              <div style={{ display: "flex", gap: "1.5rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
                <a href={site.socials.youtube.url} target="_blank" rel="noopener noreferrer" style={{ color: "#dc2626", fontWeight: 600 }}>
                  ▶ YouTube: {site.socials.youtube.name}
                </a>
                <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" style={{ color: "#db2777", fontWeight: 600 }}>
                  📷 Instagram: {site.socials.instagram.handle}
                </a>
              </div>
            </div>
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
          <div>
            <h2 style={{ margin: 0 }}>Start your career in tech today.</h2>
            <p style={{ margin: "0.4rem 0 0 0", color: "#f3f4f6" }}>Attend a free demo session and explore our live project syllabus.</p>
          </div>
          <DemoButton>Book a free demo</DemoButton>
        </div>
      </section>
    </>
  );
}
