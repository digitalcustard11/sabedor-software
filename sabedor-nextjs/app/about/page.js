import PageBanner from "@/components/PageBanner";
import { aboutParagraphs, reasons } from "@/lib/site";

export const metadata = { title: "About us" };

export default function About() {
  return (
    <>
      <PageBanner title="About us" />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="title">Why Sabedor?</h2>
            {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div>
            <h2 className="title">Reasons to choose Sabedor Software</h2>
            <ul className="ticks">{reasons.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </section>
    </>
  );
}
