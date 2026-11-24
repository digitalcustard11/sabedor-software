import Link from "next/link";
import { site } from "@/lib/site";

const quick = [
  ["/", "Home"],
  ["/about", "About us"],
  ["/courses", "Courses"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact us"],
  ["/admin", "Admin Portal"],
];
const courses = [
  ["software-testing", "Software testing"], ["android", "Android technology"], ["php-mysql", "PHP MySQL"],
  ["core-java", "Core Java"], ["advanced-java", "Advanced Java"], ["web-designing", "Web designing"],
  ["c", "C"], ["cpp", "C++"], ["vb-net", "VB .Net"], ["csharp-net", "C# .Net"], ["asp-net", "ASP .Net"],
  ["student-projects", "Project guidance"],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-footer.png" alt={site.name} className="logo-footer" />
          <p>{site.address.join(" ")}</p>
          <p>{site.phones.join(" / ")}</p>
          <p>{site.email}</p>
        </div>
        <div>
          <h4>Quick links</h4>
          <ul>{quick.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Our courses</h4>
          <ul className="two">{courses.map(([s, l]) => <li key={s}><Link href={`/courses#${s}`}>{l}</Link></li>)}</ul>
        </div>
      </div>
      <p className="wrap copy">&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</p>
    </footer>
  );
}