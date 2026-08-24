import Link from "next/link";
import { api } from "@/lib/api";
import { TrailMark } from "@/components/TrailMark";
import { contentValue, getSiteContent } from "@/lib/site-content";

export const metadata = { title: "Tentang" };

export default async function AboutPage() {
  const [founders, generations, stats, content] = await Promise.all([api.founders(), api.generations(), api.stats(), getSiteContent()]);
  const firstGeneration = generations[0];
  const lastGeneration = generations[generations.length - 1];

  return (
    <>
      <section className="about-hero heritage-about-hero">
        <div className="shell about-hero-grid">
          <div>
            <div className="page-hero-index orange-index">04</div>
            <div className="hero-kicker"><span /> {contentValue(content, "about.hero.kicker")}</div>
            <h1>{contentValue(content, "about.hero.title")}</h1>
          </div>
          <div className="about-mark">
            <TrailMark className="about-trail-mark" />
            <strong>{contentValue(content, "about.hero.motto")}</strong>
          </div>
        </div>
      </section>

      <section className="heritage-about-intro">
        <div className="shell heritage-about-intro-grid">
          <div className="heritage-about-label">{contentValue(content, "about.intro.label")}</div>
          <div>
            <h2>{contentValue(content, "about.intro.title")}</h2>
            <p>{contentValue(content, "about.intro.description")}</p>
          </div>
        </div>
      </section>

      <section className="heritage-about-facts">
        <div className="shell heritage-about-facts-grid">
          <div><strong>{stats.generations}</strong><span>Angkatan tercatat</span></div>
          <div><strong>{stats.members}</strong><span>Nomor rimba tercatat</span></div>
          <div><strong>{founders.length}</strong><span>Instruktur / Pendiri</span></div>
          <div><strong>{firstGeneration?.year ?? "—"}–{lastGeneration?.year ?? "—"}</strong><span>Rentang arsip PD</span></div>
        </div>
      </section>

      <section className="heritage-about-founders">
        <div className="shell heritage-about-founders-grid">
          <div>
            <span>{contentValue(content, "about.founders.kicker")}</span>
            <h2>{contentValue(content, "about.founders.title")}</h2>
            <p>{contentValue(content, "about.founders.description")}</p>
            <Link href="/pendiri">{contentValue(content, "about.founders.link_label")} <b>↗</b></Link>
          </div>
          <div className="heritage-about-founder-names">
            {founders.map((founder, index) => (
              <div key={founder.id}><span>{String(index + 1).padStart(2, "0")}</span><strong>{founder.fullName}</strong><small>{founder.nickname}</small></div>
            ))}
          </div>
        </div>
      </section>

      <section className="heritage-about-pillars">
        <div className="shell heritage-about-pillars-grid">
          <article><span>01</span><h3>{contentValue(content, "about.pillar1.title")}</h3><p>{contentValue(content, "about.pillar1.description")}</p></article>
          <article><span>02</span><h3>{contentValue(content, "about.pillar2.title")}</h3><p>{contentValue(content, "about.pillar2.description")}</p></article>
          <article><span>03</span><h3>{contentValue(content, "about.pillar3.title")}</h3><p>{contentValue(content, "about.pillar3.description")}</p></article>
          <article><span>04</span><h3>{contentValue(content, "about.pillar4.title")}</h3><p>{contentValue(content, "about.pillar4.description")}</p></article>
        </div>
      </section>

      <section className="about-creed-section heritage-about-creed">
        <div className="shell about-creed-grid">
          <span>{contentValue(content, "about.creed.label")}</span>
          <h2>{contentValue(content, "about.creed.title")}</h2>
          <Link href="/angkatan" className="button button-black">{contentValue(content, "about.creed.button_label")} <b>↗</b></Link>
        </div>
      </section>
    </>
  );
}
