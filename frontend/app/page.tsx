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
            <h1><span className="khome-title-orange">Satria Wira Dharma Buana</span></h1>
            <p>
              KAPPAL adalah wadah bagi pelajar yang belajar mencintai alam,
              peduli pada lingkungan, dan tumbuh bersama lewat berbagai kegiatan di lapangan.
            </p>
            <div className="khome-hero-actions">
              <Link href="/angkatan" className="khome-btn khome-btn-primary">Jelajahi angkatan <span>↗</span></Link>
              <Link href="/anggota" className="khome-btn khome-btn-ghost">Cari nomor rimba</Link>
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
          <div><div className="khome-section-no">01</div><div className="khome-section-kicker">TENTANG KAPPAL</div></div>
          <div className="khome-intro-main">
            <h2>Belajar dari alam. <span>Tumbuh bersama KAPPAL.</span></h2>
            <p>
              KAPPAL merupakan organisasi pelajar yang bergerak di bidang kepencintaalaman dan lingkungan.
              Di sini kami belajar mengenal alam, menjaga lingkungan, melatih diri, dan saling menjaga sebagai kawan seperjalanan.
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
            <div><div className="khome-section-kicker khome-section-kicker-light">02 · KEGIATAN KAPPAL</div><h2>Belajar di alam, bertumbuh bersama.</h2></div>
            <p>Dari pendakian sampai kegiatan lingkungan, setiap perjalanan memberi kesempatan untuk belajar, bekerja sama, dan lebih dekat dengan alam.</p>
          </div>
          <div className="khome-photo-story">
            <article className="khome-photo-card khome-photo-card-main" style={{ backgroundImage: `url(${HOME_PHOTOS.ridge})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy"><span>JEJAK · PENDAKIAN</span><h3>Menjaga langkah dan menjaga kawan.</h3></div>
            </article>
            <article className="khome-photo-card khome-photo-card-camp" style={{ backgroundImage: `url(${HOME_PHOTOS.camp})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy compact"><span>MALAM · KEBERSAMAAN</span><h3>Capeknya sama, ceritanya jadi lebih seru.</h3></div>
            </article>
            <article className="khome-photo-card khome-photo-card-trail" style={{ backgroundImage: `url(${HOME_PHOTOS.hike})` }}>
              <div className="khome-photo-overlay" /><div className="khome-photo-copy compact"><span>JALUR · PERJALANAN</span><h3>Belajar membaca medan dan menghargai alam.</h3></div>
            </article>
          </div>
        </div>
      </section>

      <section className="heritage-founders-home">
        <div className="shell heritage-founders-home-grid">
          <div className="heritage-founders-copy">
            <div className="khome-section-kicker">03 · ELANG RIMBA</div>
            <h2>Mengenal mereka yang memulai KAPPAL.</h2>
            <p>
              Elang Rimba adalah kelompok Instruktur/Pendiri yang menjadi bagian penting dari awal perjalanan KAPPAL.
              Dari mereka, kegiatan dan semangat KAPPAL terus dilanjutkan dari satu angkatan ke angkatan berikutnya.
            </p>
            <Link href="/pendiri" className="khome-text-link">Kenal para pendiri <span>↗</span></Link>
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
            <h2>Dari satu angkatan, lahir banyak cerita.</h2>
            <p>Setiap angkatan punya nama, teman seperjalanan, dan cerita yang berbeda. Semua menjadi bagian dari perjalanan KAPPAL dari tahun ke tahun.</p>
            <Link href="/angkatan" className="khome-text-link">Lihat angkatan KAPPAL <span>↗</span></Link>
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
            <h2>Nomor rimba adalah bagian dari perjalanan.</h2>
            <p>Setiap anggota memiliki nomor rimba yang menjadi bagian dari identitas dan perjalanan selama menjadi bagian dari KAPPAL. Dari nomor itu, kita bisa mengenal angkatan dan teman-teman seperjalanan.</p>
            <Link href="/anggota" className="khome-btn khome-btn-primary">Cari nomor rimba <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="khome-archive heritage-home-archive">
        <div className="shell">
          <div className="khome-archive-head">
            <div><div className="khome-section-kicker">06 · KENANGAN</div><h2>Setiap perjalanan punya cerita untuk dikenang.</h2></div>
            <Link href="/kenangan" className="khome-text-link">Lihat kenangan <span>↗</span></Link>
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
