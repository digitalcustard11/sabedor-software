import PageBanner from "@/components/PageBanner";
import DemoButton from "@/components/DemoButton";
import { softwareParagraphs, services } from "@/lib/site";

export const metadata = { title: "Software development" };

export default function Software() {
  return (
    <>
      <PageBanner title="Software development" />
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="title">Why Sabedor Software ?</h2>
            {softwareParagraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div>
            <h2 className="title">Services offered</h2>
            <ul className="ticks">{services.map((s) => <li key={s}>{s}</li>)}</ul>
            <DemoButton>Contact our team</DemoButton>
          </div>
        </div>
      </section>
    </>
  );
}
