import Link from "next/link";
import PageBanner from "@/components/PageBanner";

export const metadata = {
  title: "404 - Page Not Found | Sabedor Software",
};

export default function NotFound() {
  return (
    <>
      <PageBanner title="404 - Page Not Found" />
      <section className="section">
        <div className="wrap" style={{ textAlign: "center", padding: "3rem 1rem" }}>
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Oops! Page Not Found</h2>
          <p style={{ maxWidth: "540px", margin: "0 auto 2rem auto", color: "#64748b" }}>
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn">
              Back to Home
            </Link>
            <Link href="/courses" className="btn ghost">
              View All Courses
            </Link>
            <Link href="/contact" className="btn ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
