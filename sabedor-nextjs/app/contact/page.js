import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata = { title: "Contact us" };

export default function Contact() {
  return (
    <>
      <PageBanner title="Contact us" />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2 className="title">Visit or call us</h2>
            <h3>Address</h3>
            <p>{site.address.map((l) => <span key={l}>{l}<br /></span>)}</p>
            <h3>Phone</h3>
            <p>{site.phones.map((p) => <span key={p}><a href={`tel:${p.replace(/[^+\d]/g, "")}`}>{p}</a><br /></span>)}</p>
            <h3>Email</h3>
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <ContactForm />
        </div>
      </section>
      <iframe title="Sabedor Software India on Google Maps" className="map" src={site.mapSrc} loading="lazy" allowFullScreen />
    </>
  );
}
