"use client";
import { useEffect, useState } from "react";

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
              onClick={() => { setActive(c.slug); history.replaceState(null, "", `#${c.slug}`); }}
            >
              {c.title}
            </button>
          </li>
        ))}
      </ul>
      <article className="card course" role="tabpanel">
        <h2>{course.title}</h2>
        {course.duration && <p className="duration">Duration: {course.duration}</p>}
        {course.groups?.length ? (
          course.groups.map((g, i) => (
            <section key={i}>
              <h3>{g.heading}</h3>
              {g.text && <p>{g.text}</p>}
              {g.items?.length > 0 && <ul className="chips">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))
        ) : (
          <p>Syllabus details will be added soon. Contact us for the full topic list.</p>
        )}
      </article>
    </div>
  );
}
