"use client";
import { useEffect, useState } from "react";
import DemoButton from "@/components/DemoButton";

export default function CourseTabs({ courses }) {
  const [active, setActive] = useState(courses[0]?.slug);

  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (courses.some((c) => c.slug === h)) setActive(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [courses]);

  const course = courses.find((c) => c.slug === active);
  if (!course) return null;

  return (
    <div className="course-layout">
      <ul className="tabs" role="tablist" aria-label="Courses">
        {courses.map((c) => (
          <li key={c.slug}>
            <button
              role="tab"
              aria-selected={c.slug === active}
              onClick={() => {
                setActive(c.slug);
                history.replaceState(null, "", `#${c.slug}`);
              }}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
            >
              <span>{c.title}</span>
              {c.badge && (
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "4px",
                    background: c.slug === "free-workshops" ? "#27ae60" : "var(--accent-dark, #b83d1b)",
                    color: "#fff",
                    marginLeft: "0.5rem",
                    whiteSpace: "nowrap"
                  }}
                >
                  {c.badge}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <article className="card course" role="tabpanel" style={{ padding: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <h2 style={{ margin: 0 }}>{course.title}</h2>
            {course.duration && <p className="duration" style={{ marginTop: "0.25rem" }}>Duration / Mode: {course.duration}</p>}
          </div>
          <div style={{ alignSelf: "center" }}>
            <DemoButton>Book Free Demo / Enquire</DemoButton>
          </div>
        </div>

        {course.summary && (
          <p style={{ marginTop: "1rem", fontSize: "1.05rem", color: "#444", borderLeft: "3px solid var(--accent, #e67e22)", paddingLeft: "0.75rem" }}>
            {course.summary}
          </p>
        )}

        {course.groups?.length ? (
          <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1.75rem" }}>
            {course.groups.map((g, i) => (
              <section
                key={i}
                style={{
                  background: "#fafafa",
                  border: "1px solid #e8e8e8",
                  borderRadius: "8px",
                  padding: "1.25rem 1.5rem"
                }}
              >
                <h3 style={{ margin: "0 0 0.75rem 0", color: "#1f2937", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ color: "var(--accent, #e67e22)" }}>❖</span> {g.heading}
                </h3>
                {g.text && <p style={{ margin: "0 0 0.75rem 0", color: "#4b5563" }}>{g.text}</p>}
                
                {g.items?.length > 0 && (
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "grid",
                      gridTemplateColumns: g.items.some((it) => it.length > 55) ? "1fr" : "repeat(auto-fill, minmax(260px, 1fr))",
                      gap: "0.5rem"
                    }}
                  >
                    {g.items.map((t, idx) => (
                      <li
                        key={idx}
                        style={{
                          background: "#ffffff",
                          border: "1px solid #e5e7eb",
                          borderRadius: "6px",
                          padding: "0.5rem 0.85rem",
                          fontSize: "0.93rem",
                          lineHeight: "1.5",
                          color: "#374151",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "0.5rem"
                        }}
                      >
                        <span style={{ color: "#10b981", fontWeight: "bold" }}>✓</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        ) : (
          <p>Syllabus details will be added soon. Contact us for the full topic list.</p>
        )}

        {course.slug !== "free-workshops" && (
          <div
            style={{
              marginTop: "2.5rem",
              padding: "1.25rem 1.5rem",
              background: "#ecfdf5",
              border: "1px dashed #10b981",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem"
            }}
          >
            <div>
              <h4 style={{ margin: 0, color: "#065f46" }}>🎁 Included Free with this Course: 7 Placement Workshops</h4>
              <p style={{ margin: "0.35rem 0 0 0", fontSize: "0.9rem", color: "#047857" }}>
                Maths Aptitude, Agile Scrum, JIRA, SQL Server/MySQL, Business Email Writing, GIT-GITHUB & CI-CD Pipeline.
              </p>
            </div>
            <a
              href="#free-workshops"
              onClick={() => {
                setActive("free-workshops");
                history.replaceState(null, "", "#free-workshops");
              }}
              className="btn ghost"
              style={{ fontSize: "0.88rem", padding: "0.4rem 0.9rem" }}
            >
              View Workshops
            </a>
          </div>
        )}
      </article>
    </div>
  );
}
