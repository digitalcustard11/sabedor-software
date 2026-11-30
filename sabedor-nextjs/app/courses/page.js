import PageBanner from "@/components/PageBanner";
import CourseTabs from "@/components/CourseTabs";
import { getCourses } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata = {
  title: "Industrial Training & Job-Oriented Courses | Sabedor Software",
  description:
    "Explore our complete curriculum for .NET FullStack, Fullstack Java, Manual & Automation Testing, Python Full Stack, AI, Android, Data Analytics, and Data Science.",
};
export const dynamic = "force-dynamic";

export default async function Courses() {
  const courses = await getCourses();
  return (
    <>
      <PageBanner title="Industrial Training & Syllabuses" />

      {/* Curriculum Highlight Banner */}
      <section style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "1.5rem 0" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <span style={{ fontSize: "0.85rem", textTransform: "uppercase", fontWeight: 700, color: "var(--accent, #e67e22)", letterSpacing: "1px" }}>
              Comprehensive Industry Syllabuses
            </span>
            <h2 style={{ fontSize: "1.45rem", margin: "0.25rem 0 0 0", color: "#0f172a" }}>
              Practical Coding, 3-Project Internships & 7 Free Placement Workshops
            </h2>
          </div>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", fontSize: "0.92rem", color: "#334155" }}>
            <span>📞 Reception: <a href="tel:+919225360135" style={{ fontWeight: 600 }}>9225360135</a></span>
            <span>📞 Admin: <a href="tel:+919168187135" style={{ fontWeight: 600 }}>9168187135</a></span>
            <span>📞 HR: <a href="tel:+918421857135" style={{ fontWeight: 600 }}>8421857135</a></span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {courses.length ? (
            <CourseTabs courses={courses} />
          ) : (
            <p>No courses found. Check MONGODB_URI and run <code>npm run seed</code>.</p>
          )}
        </div>
      </section>
    </>
  );
}
