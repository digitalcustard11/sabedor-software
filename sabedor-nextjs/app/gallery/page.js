import PageBanner from "@/components/PageBanner";
import { getGallery } from "@/lib/data";

export const metadata = { title: "Gallery" };
export const dynamic = "force-dynamic";

export default async function Gallery() {
  const images = await getGallery();
  return (
    <>
      <PageBanner title="Gallery" />
      <section className="section">
        <div className="wrap">
          <div className="gallery-header-row">
            <div>
              <h2 className="title" style={{ marginBottom: "0.25rem" }}>Our Campus & Student Activities</h2>
              <p className="sub" style={{ marginBottom: "1.5rem" }}>
                Glimpses of training sessions, workshops, practical labs, and student project presentations at Sabedor Software.
              </p>
            </div>
          </div>

          <div className="gallery">
            {images.map((g) => (
              <a
                key={g._id}
                href={g.src}
                target="_blank"
                rel="noreferrer"
                className="gallery-item-link"
                title={g.title || g.alt || "Sabedor Software India"}
              >
                <div className="gallery-item-wrap">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.alt || "Sabedor Software India"} loading="lazy" />
                  {(g.title || g.alt) && (
                    <div className="gallery-item-caption">
                      <span className="gallery-item-title">{g.title || g.alt}</span>
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>

          {!images.length && (
            <div className="admin-empty-state" style={{ background: "var(--paper)", padding: "3rem", borderRadius: "8px" }}>
              <p style={{ margin: 0 }}>No gallery images have been published yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
