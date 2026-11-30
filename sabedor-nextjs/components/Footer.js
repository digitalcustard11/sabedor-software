import Link from "next/link";
import { site } from "@/lib/site";

const quick = [
  ["/", "Home"],
  ["/about", "About us"],
  ["/courses", "All Courses & Syllabus"],
  ["/software", "Software Development"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact us"],
  ["/admin", "Admin Portal"],
];

const featuredCourses = [
  [".NET FullStack Web", "dotnet-fullstack"],
  ["Fullstack Java", "fullstack-java"],
  ["Manual & Automation Testing", "software-testing"],
  ["Python Full Stack", "python-fullstack"],
  ["Artificial Intelligence (AI)", "artificial-intelligence"],
  ["Data Analytics", "data-analytics"],
  ["Data Science", "data-science"],
  ["Android App Development", "android"],
  ["C Programming", "c-programming"],
  ["C++ Programming", "cpp-programming"],
  ["Data Structure & Algo", "data-structure"],
  ["Oracle (Basic & Advance)", "oracle-database"],
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="wrap foot-grid">
        {/* Brand & Direct Contacts Column */}
        <div className="foot-col-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-footer.png"
            alt={site.name}
            className="logo-footer"
            width={180}
            height={56}
          />
          <p className="foot-desc">{site.tagline}</p>
          <p className="foot-address">{site.address.join(" ")}</p>

          <div className="foot-subgroup">
            <h4 className="foot-title">Direct Contacts</h4>
            <ul className="foot-contact-list">
              {site.contacts.map((c) => (
                <li key={c.label}>
                  <span className="foot-label">{c.label}:</span>{" "}
                  <a href={`tel:${c.tel}`} className="foot-link">
                    {c.number}
                  </a>
                </li>
              ))}
              <li>
                <span className="foot-label">Email:</span>{" "}
                <a href={`mailto:${site.email}`} className="foot-link">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="foot-subgroup">
            <h4 className="foot-title">Connect With Us</h4>
            <div className="foot-socials-list">
              <a
                href={site.socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="foot-social-link"
                aria-label={`Sabedor Software on YouTube: ${site.socials.youtube.name}`}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="foot-social-svg"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>YouTube: {site.socials.youtube.name}</span>
              </a>
              <a
                href={site.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="foot-social-link"
                aria-label={`Sabedor Software on Instagram: ${site.socials.instagram.handle}`}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="foot-social-svg"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>Instagram: {site.socials.instagram.handle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="foot-col-quick">
          <h4 className="foot-title">Quick Links</h4>
          <nav aria-label="Quick Links">
            <ul className="foot-nav-list">
              {quick.map(([h, l]) => (
                <li key={h}>
                  <Link href={h} className="foot-link">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Our Courses Column (Spans remaining width) */}
        <div className="foot-col-courses">
          <h4 className="foot-title">Our Courses</h4>
          <nav aria-label="Our Courses">
            <ul className="foot-courses-grid">
              {featuredCourses.map(([label, slug]) => (
                <li key={slug}>
                  <Link href={`/courses#${slug}`} className="foot-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-workshop-wrap">
            <Link href="/courses#free-workshops" className="foot-workshop-pill">
              <span className="foot-workshop-badge">Free</span>
              <span>Value-Added Workshops (7 Modules) &rarr;</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Divider & Bottom Bar */}
      <div className="foot-bottom">
        <div className="wrap foot-bottom-inner">
          <p className="foot-copy">
            &copy; 2026 Sabedor Software India (SSI). All rights reserved.
          </p>
          <nav aria-label="Legal navigation" className="foot-legal-nav">
            <Link href="#" className="foot-legal-link">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="foot-legal-sep">
              •
            </span>
            <Link href="#" className="foot-legal-link">
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
