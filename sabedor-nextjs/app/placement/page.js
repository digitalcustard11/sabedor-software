import fs from "node:fs";
import path from "node:path";
import PageBanner from "@/components/PageBanner";
import styles from "./placement.module.css";

export const metadata = { title: "Our Placement" };

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

function getPlacementPhotos() {
  const dir = path.join(process.cwd(), "public", "images", "Placed Students");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isFile() &&
        IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }))
    .map((entry) => {
      const baseName = path.basename(entry.name, path.extname(entry.name));
      return {
        fileName: entry.name,
        src: `/images/Placed%20Students/${encodeURIComponent(entry.name)}`,
        alt: baseName.startsWith("WhatsApp Image")
          ? "Placed Student - Sabedor Software"
          : `${baseName} - Placed Student`,
      };
    });
}

export default function PlacementPage() {
  const photos = getPlacementPhotos();

  return (
    <>
      <PageBanner title="Our Placement" />
      <section className="section">
        <div className="wrap">
          <div className="gallery-header-row">
            <div>
              <h2 className="title" style={{ marginBottom: "0.25rem" }}>
                Our Placed Students
              </h2>
              <p className="sub" style={{ marginBottom: "1.5rem" }}>
                Congratulations to our students placed across leading IT companies.
              </p>
            </div>
          </div>

          <div className={styles.grid}>
            {photos.map((photo) => (
              <a
                key={photo.fileName}
                href={photo.src}
                target="_blank"
                rel="noreferrer"
                className={styles.card}
                title={photo.alt}
              >
                <div className={styles.imageWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </div>
              </a>
            ))}
          </div>

          {!photos.length && (
            <div
              className="admin-empty-state"
              style={{ background: "var(--paper)", padding: "3rem", borderRadius: "8px" }}
            >
              <p style={{ margin: 0 }}>No placement photos have been published yet.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
