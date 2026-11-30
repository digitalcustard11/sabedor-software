import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact Us | Sabedor Software",
  description: "Get in touch with Sabedor Software Nashik for software development and industrial training inquiries.",
};

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact us" />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2 className="title">Visit or call us</h2>
            
            <div style={{ marginBottom: "1.5rem" }}>
              <h3>Phone Contacts</h3>
              <p style={{ marginTop: "0.5rem", lineHeight: "1.8" }}>
                {site.contacts.map((c) => (
                  <span key={c.label} style={{ display: "block" }}>
                    <strong style={{ color: "var(--accent-dark, #b83d1b)" }}>{c.label}:</strong>{" "}
                    <a href={`tel:${c.tel}`} style={{ fontWeight: 600 }}>{c.number}</a>
                  </span>
                ))}
              </p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <h3>Social & Channels</h3>
              <p style={{ marginTop: "0.5rem", lineHeight: "2" }}>
                <a
                  href={site.socials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#c4302b", fontWeight: 600, textDecoration: "none" }}
                >
                  <span>📺 YouTube:</span> {site.socials.youtube.name}
                </a>
                <a
                  href={site.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#e1306c", fontWeight: 600, textDecoration: "none" }}
                >
                  <span>📸 Instagram:</span> {site.socials.instagram.handle}
                </a>
              </p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <h3>Address</h3>
              <p>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</p>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <h3>Email</h3>
              <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>
      <iframe
        title="Sabedor Software India on Google Maps"
        className="map"
        src={site.mapSrc}
        loading="lazy"
        allowFullScreen
      />
    </>
  );
}
