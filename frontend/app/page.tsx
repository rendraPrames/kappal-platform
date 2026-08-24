import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { contentList, contentValue, getSiteContent } from "@/lib/site-content";

const HOME_PHOTOS = {
  hero: "https://images.unsplash.com/photo-1706348185937-e042f69a77ae?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=3000",
  ridge: "https://images.unsplash.com/photo-1679934857993-18314d368740?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  hike: "https://images.unsplash.com/photo-1733968516453-14d7dce39b0f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  camp: "https://images.unsplash.com/photo-1758272960336-e304478e50de?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
};

export default async function Home() {
  const [stats, generations, memories, founders, content, members] = await Promise.all([
    api.stats(),
    api.generations(),
    api.memories(),
    api.founders(),
    getSiteContent(),
    api.members("", ""),
  ]);

  const numberParts = (members[0]?.forestNumber ?? "").trim().split(/\s+/).filter(Boolean);
  const forestPrefix = numberParts.length >= 3 ? numberParts[0] : "";
  const forestNumber = numberParts.length >= 3 ? numberParts.slice(1, -1).join(" ") : (members[0]?.forestNumber ?? "—");
  const forestSuffix = numberParts.length >= 3 ? numberParts[numberParts.length - 1] : "";

  const values = contentList(content, "home.intro.values");

  const featuredGenerations = generations.slice(-4).reverse();
  const featuredMemories = memories.slice(0, 3);

  return (
    <>
      <section className="khome-hero heritage-home-hero">
        <div className="khome-hero-photo" style={{ backgroundImage: `url(${HOME_PHOTOS.hero})` }} aria-hidden="true" />
        <div className="khome-hero-shade" aria-hidden="true" />
        <div className="khome-contour" aria-hidden="true" />

        <div className="shell khome-hero-shell">
          <div className="khome-hero-copy">
            <h1><span className="khome-title-orange">{contentValue(content, "home.hero.title")}</span></h1>
            <p>{contentValue(content, "home.hero.description")}</p>
            <div className="khome-hero-actions">
              <Link href="/angkatan" className="khome-btn khome-btn-primary">{contentValue(content, "home.hero.primary_label")} <span>↗</span></Link>
              <Link href="/anggota" className="khome-btn khome-btn-ghost">{contentValue(content, "home.hero.secondary_label")}</Link>
            </div>
          </div>
          <div className="khome-hero-stats" aria-label="Statistik KAPPAL">
            <div><strong>{stats.generations}</strong><span>Angkatan</span></div>
            <div><strong>{stats.members}</strong><span>Nomor rimba</span></div>
            <div><strong>{stats.memories}</strong><span>Kenangan</span></div>
          </div>
        </div>
      </section>

      <section className="khome-intro">
        <div className="shell khome-intro-grid">
          <div><div className="khome-section-no">01</div><div className="khome-section-kicker">{contentValue(content, "home.intro.kicker")}</div></div>
          <div className="khome-intro-main">
            <h2>{contentValue(content, "home.intro.title")}</h2>
            <p>{contentValue(content, "home.intro.description")}</p>
            <div className="khome-values">{values.map((value) => <span key={value}>{value}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="khome-moments">
        <div className="shell">
          <div className="khome-moments-head">
            <div><div className="khome-section-kicker khome-section-kicker-light">02 · {contentValue(content, "home.moments.kicker")}</div><h2>{contentValue(content, "home.moments.title")}</h2></div>
            <p>{contentValue(content, "home.moments.description")}</p>
          </div>
          <div className="khome-photo-story">
            <article className="khome-photo-card khome-photo-card-main" style={{ backgroundImage: `url(${HOME_PHOTOS.ridge})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy"><span>{contentValue(content, "home.moment1.label")}</span><h3>{contentValue(content, "home.moment1.title")}</h3></div>
            </article>
            <article className="khome-photo-card khome-photo-card-camp" style={{ backgroundImage: `url(${HOME_PHOTOS.camp})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy compact"><span>{contentValue(content, "home.moment2.label")}</span><h3>{contentValue(content, "home.moment2.title")}</h3></div>
            </article>
            <article className="khome-photo-card khome-photo-card-trail" style={{ backgroundImage: `url(${HOME_PHOTOS.hike})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy compact"><span>{contentValue(content, "home.moment3.label")}</span><h3>{contentValue(content, "home.moment3.title")}</h3></div>
            </article>
          </div>
        </div>
      </section>

      <section className="heritage-founders-home">
        <div className="shell heritage-founders-home-grid">
          <div className="heritage-founders-copy">
            <div className="khome-section-kicker">03 · {contentValue(content, "home.founders.kicker")}</div>
            <h2>{contentValue(content, "home.founders.title")}</h2>
            <p>{contentValue(content, "home.founders.description")}</p>
            <Link href="/pendiri" className="khome-text-link">{contentValue(content, "home.founders.link_label")} <span>↗</span></Link>
          </div>
          <div className="heritage-founder-list">
            {founders.map((founder, index) => (
              <Link href="/pendiri" className="heritage-founder-row" key={founder.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{founder.fullName}</strong>{founder.nickname && <small>{founder.nickname}</small>}</div>
                <b>↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="khome-generations heritage-home-generations">
        <div className="shell khome-generation-layout">
          <div className="khome-generation-copy">
            <div className="khome-section-kicker">04 · {contentValue(content, "home.generations.kicker")}</div>
            <h2>{contentValue(content, "home.generations.title")}</h2>
            <p>{contentValue(content, "home.generations.description")}</p>
            <Link href="/angkatan" className="khome-text-link">{contentValue(content, "home.generations.link_label")} <span>↗</span></Link>
          </div>
          <div className="khome-generation-list">
            {featuredGenerations.map((generation) => (
              <Link key={generation.id} href={`/angkatan/${generation.slug}`} className="khome-generation-row">
                <span className="khome-generation-index">{generation.number ? String(generation.number).padStart(2, "0") : "—"}</span>
                <div><small>{generation.code}{generation.year ? ` · PD ${generation.year}` : ""}</small><strong>{generation.name}</strong>{generation.korumName && <p>Korum · {generation.korumName}</p>}</div>
                <div className="khome-generation-meta"><span>{generation.memberCount}</span><small>ANGGOTA</small></div><b>↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="khome-number">
        <div className="shell khome-number-grid">
          <div className="khome-number-visual" aria-label={`Nomor rimba ${members[0]?.forestNumber ?? ""}`.trim()}>
            <span className="khome-number-prefix">{forestPrefix}</span><strong>{forestNumber}</strong><span className="khome-number-suffix">{forestSuffix}</span>
            <div className="khome-number-caption">NOMOR RIMBA · IDENTITAS ANGGOTA</div>
          </div>
          <div className="khome-number-copy">
            <div className="khome-section-kicker khome-section-kicker-light">05 · {contentValue(content, "home.number.kicker")}</div>
            <h2>{contentValue(content, "home.number.title")}</h2>
            <p>{contentValue(content, "home.number.description")}</p>
            <Link href="/anggota" className="khome-btn khome-btn-primary">{contentValue(content, "home.number.button_label")} <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="khome-archive heritage-home-archive">
        <div className="shell">
          <div className="khome-archive-head">
            <div><div className="khome-section-kicker">06 · {contentValue(content, "home.archive.kicker")}</div><h2>{contentValue(content, "home.archive.title")}</h2></div>
            <Link href="/kenangan" className="khome-text-link">{contentValue(content, "home.archive.link_label")} <span>↗</span></Link>
          </div>
          {featuredMemories.length > 0 ? (
            <div className="khome-memory-grid">
              {featuredMemories.map((memory) => (
                <Link key={memory.id} href={`/kenangan/${memory.slug}`} className="khome-memory-card">
                  <div className={`khome-memory-image${memory.coverImageUrl ? " has-cover" : ""}`} style={memory.coverImageUrl ? { backgroundImage: `url(${memory.coverImageUrl})` } : undefined}>
                    <div className="khome-memory-image-shade" />
                    <div className="khome-memory-date">{memory.eventDate ? formatDate(memory.eventDate, "short") : "ARSIP KAPPAL"}</div>
                  </div>
                  <div className="khome-memory-body"><small>{[memory.generationName, memory.location].filter(Boolean).join(" · ") || "KAPPAL"}</small><h3>{memory.title}</h3>{memory.excerpt && <p>{memory.excerpt}</p>}<span>Buka arsip ↗</span></div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="heritage-real-empty">
              <span>ARSIP PUBLIK</span>
              <h3>Belum ada kenangan yang dipublikasikan.</h3>
              <p>Saat ini belum ada dokumentasi yang ditampilkan. Arsip akan bertambah seiring kenangan KAPPAL yang didokumentasikan dan dibagikan.</p>
            </div>
          )}
        </div>
      </section>

      <section className="khome-closing">
        <div className="shell khome-closing-inner"><span>KAPPAL</span><blockquote>“Satria Wira Dharma Buana”</blockquote><p>Belajar dari alam. Peduli lingkungan. Bersama dalam perjalanan.</p></div>
      </section>
    </>
  );
}
