import PageBanner from "@/components/PageBanner";
import { aboutParagraphs, reasons, site } from "@/lib/site";
import { getStaff } from "@/lib/data";
import DemoButton from "@/components/DemoButton";

export const metadata = { title: "About us | Sabedor Software" };

export default function About() {
  const staff = getStaff();

  return (
    <>
      <PageBanner title="About Sabedor Software" />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="title">Why Sabedor Software?</h2>
            {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}

            <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--paper, #f7f7f7)", borderRadius: "8px" }}>
              <h3>Official Contact & Social Channels</h3>
              <p style={{ marginTop: "0.5rem", lineHeight: "1.8" }}>
                {site.contacts.map((c) => (
                  <span key={c.label} style={{ display: "block" }}>
                    <strong>{c.label}:</strong> <a href={`tel:${c.tel}`}>{c.number}</a>
                  </span>
                ))}
              </p>
              <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <a href={site.socials.youtube.url} target="_blank" rel="noopener noreferrer" style={{ color: "#dc2626", fontWeight: 600 }}>
                  ▶ YouTube Channel: {site.socials.youtube.name}
                </a>
                <a href={site.socials.instagram.url} target="_blank" rel="noopener noreferrer" style={{ color: "#db2777", fontWeight: 600 }}>
                  📷 Instagram: {site.socials.instagram.handle}
                </a>
              </div>
            </div>
          </div>
          <div>
            <h2 className="title">Reasons to choose Sabedor Software</h2>
            <ul className="ticks">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
            <div style={{ marginTop: "2rem" }}>
              <DemoButton>Book a free demo class</DemoButton>
            </div>
          </div>
        </div>
      </section>

      {staff.length > 0 && (
        <section className="section tint">
          <div className="wrap">
            <h2 className="title">Our Team &amp; Staff</h2>
            <p className="sub">
              Meet the experienced faculty and administration team dedicated to your career growth.
            </p>
            <div className="staff-grid">
              {staff.map((member) => (
                <div key={member.id} className="staff-card">
                  <div className="staff-photo-wrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={member.src} alt={member.name} loading="lazy" />
                  </div>
                  <h3 className="staff-name">{member.name}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
