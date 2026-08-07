import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";

const HOME_PHOTOS = {
  hero: "https://images.unsplash.com/photo-1706348185937-e042f69a77ae?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=60&w=3000",
  ridge: "https://images.unsplash.com/photo-1679934857993-18314d368740?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  hike: "https://images.unsplash.com/photo-1733968516453-14d7dce39b0f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  camp: "https://images.unsplash.com/photo-1758272960336-e304478e50de?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
};

export default async function Home() {
  const [stats, generations, memories, founders] = await Promise.all([
    api.stats(),
    api.generations(),
    api.memories(),
    api.founders(),
  ]);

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
            <div className="khome-overline"><span className="khome-overline-dot" />KAPPAL · PECINTA ALAM &amp; LINGKUNGAN</div>
            <h1>
              <span className="khome-title-light">Hidup di alam.</span>
              <span className="khome-title-orange">Tumbuh dalam</span>
              <span className="khome-title-orange">persaudaraan.</span>
            </h1>
            <p>
              Ruang keluarga besar KAPPAL lintas generasi untuk saling mengenal,
              menelusuri nomor rimba, dan menjaga cerita perjalanan dari setiap angkatan.
            </p>
            <div className="khome-hero-actions">
              <Link href="/angkatan" className="khome-btn khome-btn-primary">Jelajahi angkatan <span>↗</span></Link>
              <Link href="/anggota" className="khome-btn khome-btn-ghost">Cari nomor rimba</Link>
            </div>
          </div>

          <aside className="khome-creed-lockup">
            <div className="khome-creed-heading">
              <span className="khome-creed-eyebrow">SEMBOYAN KAPPAL</span>
              <span className="khome-creed-rule" aria-hidden="true" />
            </div>
            <strong><span>Satria Wira</span><span>Dharma Buana</span></strong>
          </aside>

          <div className="khome-hero-stats" aria-label="Statistik KAPPAL">
            <div><strong>{stats.generations}</strong><span>Angkatan</span></div>
            <div><strong>{stats.members}</strong><span>Nomor rimba</span></div>
            <div><strong>{stats.memories}</strong><span>Kenangan</span></div>
          </div>
        </div>
      </section>

      <section className="khome-intro">
        <div className="shell khome-intro-grid">
          <div><div className="khome-section-no">01</div><div className="khome-section-kicker">TENTANG KAPPAL</div></div>
          <div className="khome-intro-main">
            <h2>Alam mengajarkan bertahan.<span> KAPPAL mengajarkan berjalan bersama.</span></h2>
            <p>
              Pendidikan dasar, latihan lapangan, pendakian, kegiatan lingkungan, dan perjalanan lintas angkatan
              membentuk persaudaraan yang tetap terhubung melalui nama angkatan dan nomor rimba.
            </p>
            <div className="khome-values">
              <span>PERSAUDARAAN</span><span>KEBERANIAN</span><span>TANGGUNG JAWAB</span><span>KEPEDULIAN ALAM</span>
            </div>
          </div>
        </div>
      </section>

      <section className="khome-moments">
        <div className="shell">
          <div className="khome-moments-head">
            <div><div className="khome-section-kicker khome-section-kicker-light">02 · MOMEN KEBERSAMAAN</div><h2>Naik bersama. Bertahan bersama. Pulang membawa cerita.</h2></div>
            <p>Alam menjadi ruang belajar untuk mengenal batas diri, menjaga kawan seperjalanan, dan membawa pulang cerita yang terus hidup lintas generasi.</p>
          </div>
          <div className="khome-photo-story">
            <article className="khome-photo-card khome-photo-card-main" style={{ backgroundImage: `url(${HOME_PHOTOS.ridge})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy"><span>JEJAK · PENDAKIAN</span><h3>Berjalan bersama sampai kembali bersama.</h3></div>
            </article>
            <article className="khome-photo-card khome-photo-card-camp" style={{ backgroundImage: `url(${HOME_PHOTOS.camp})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy compact"><span>MALAM · KEBERSAMAAN</span><h3>Ruang untuk berbagi cerita setelah perjalanan panjang.</h3></div>
            </article>
            <article className="khome-photo-card khome-photo-card-trail" style={{ backgroundImage: `url(${HOME_PHOTOS.hike})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy compact"><span>JALUR · PERJALANAN</span><h3>Setiap langkah membawa tanggung jawab untuk menjaga satu sama lain.</h3></div>
            </article>
          </div>
        </div>
      </section>

      <section className="heritage-founders-home">
        <div className="shell heritage-founders-home-grid">
          <div className="heritage-founders-copy">
            <div className="khome-section-kicker">03 · ELANG RIMBA</div>
            <h2>Dari lima nama, perjalanan lintas generasi dimulai.</h2>
            <p>
              Arsip KAPPAL mencatat lima Instruktur/Pendiri dalam kelompok Elang Rimba.
              Nama-nama ini menjadi bagian dari awal perjalanan yang kemudian diteruskan oleh setiap angkatan.
            </p>
            <Link href="/pendiri" className="khome-text-link">Buka jejak pendiri <span>↗</span></Link>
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
            <div className="khome-section-kicker">04 · LINTAS GENERASI</div>
            <h2>Setiap angkatan punya nama. Setiap nama punya jejak.</h2>
            <p>Arsip angkatan yang tercatat membentang dari WANARA hingga KELABANG, dengan Korum dan tahun Pendidikan Dasar sebagai bagian dari identitas generasi.</p>
            <Link href="/angkatan" className="khome-text-link">Lihat seluruh angkatan <span>↗</span></Link>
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
          <div className="khome-number-visual" aria-label="Nomor rimba K 283 SN">
            <span className="khome-number-prefix">K</span><strong>283</strong><span className="khome-number-suffix">SN</span>
            <div className="khome-number-caption">NOMOR RIMBA · IDENTITAS ANGGOTA</div>
          </div>
          <div className="khome-number-copy">
            <div className="khome-section-kicker khome-section-kicker-light">05 · NOMOR RIMBA</div>
            <h2>Lebih dari nomor urut. <span>Identitas yang terhubung dengan generasi.</span></h2>
            <p>Nomor rimba menghubungkan anggota dengan angkatan dan urutan keanggotaannya, sehingga jejak lintas generasi dapat ditelusuri melalui satu identitas yang konsisten.</p>
            <Link href="/anggota" className="khome-btn khome-btn-primary">Temukan anggota <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="khome-archive heritage-home-archive">
        <div className="shell">
          <div className="khome-archive-head">
            <div><div className="khome-section-kicker">06 · ARSIP KENANGAN</div><h2>Perjalanan disimpan agar dapat ditemukan kembali.</h2></div>
            <Link href="/kenangan" className="khome-text-link">Buka museum digital <span>↗</span></Link>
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
              <p>Jumlah arsip publik saat ini tercatat {stats.memories}. Direktori akan menampilkan dokumentasi yang sudah masuk dan berstatus publik.</p>
            </div>
          )}
        </div>
      </section>

      <section className="khome-closing">
        <div className="shell khome-closing-inner"><span>KAPPAL</span><blockquote>“Satria Wira Dharma Buana”</blockquote><p>Menjaga alam. Menjaga saudara. Menjaga jejak lintas generasi.</p></div>
      </section>
    </>
  );
}
