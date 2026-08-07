import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";

const HOME_PHOTOS = {
  hero: "https://images.unsplash.com/photo-1706348185937-e042f69a77ae?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  ridge: "https://images.unsplash.com/photo-1679934857993-18314d368740?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  hike: "https://images.unsplash.com/photo-1733968516453-14d7dce39b0f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  camp: "https://images.unsplash.com/photo-1758272960336-e304478e50de?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  together: "https://images.unsplash.com/photo-1758272960256-45397872790b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
};

const fallbackMemoryPhotos = [HOME_PHOTOS.ridge, HOME_PHOTOS.camp, HOME_PHOTOS.hike];

export default async function Home() {
  const [stats, generations, memories] = await Promise.all([
    api.stats(),
    api.generations(),
    api.memories(),
  ]);

  const featuredGenerations = generations.slice(0, 4);
  const featuredMemories = memories.slice(0, 3);

  return (
    <>
      <section className="khome-hero">
        <div
          className="khome-hero-photo"
          style={{ backgroundImage: `url(${HOME_PHOTOS.hero})` }}
          aria-hidden="true"
        />
        <div className="khome-hero-shade" aria-hidden="true" />
        <div className="khome-contour" aria-hidden="true" />

        <div className="shell khome-hero-shell">
          <div className="khome-hero-copy">
            <div className="khome-overline">
              <span className="khome-overline-dot" />
              KAPPAL · PECINTA ALAM &amp; LINGKUNGAN
            </div>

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
              <Link href="/angkatan" className="khome-btn khome-btn-primary">
                Jelajahi angkatan <span>↗</span>
              </Link>
              <Link href="/anggota" className="khome-btn khome-btn-ghost">
                Cari nomor rimba
              </Link>
            </div>
          </div>

          <aside className="khome-creed-lockup">
            <div className="khome-creed-heading">
              <span className="khome-creed-eyebrow">SEMBOYAN KAPPAL</span>
              <span className="khome-creed-rule" aria-hidden="true" />
            </div>
            <strong>
              <span>Satria Wira</span>
              <span>Dharma Buana</span>
            </strong>
          </aside>

          <div className="khome-hero-stats" aria-label="Statistik KAPPAL">
            <div>
              <strong>{stats.generations}</strong>
              <span>Angkatan</span>
            </div>
            <div>
              <strong>{stats.members}</strong>
              <span>Nomor rimba</span>
            </div>
            <div>
              <strong>{stats.memories}</strong>
              <span>Kenangan</span>
            </div>
          </div>
        </div>
      </section>

      <section className="khome-intro">
        <div className="shell khome-intro-grid">
          <div>
            <div className="khome-section-no">01</div>
            <div className="khome-section-kicker">TENTANG KAPPAL</div>
          </div>

          <div className="khome-intro-main">
            <h2>
              Alam mengajarkan bertahan.
              <span> KAPPAL mengajarkan berjalan bersama.</span>
            </h2>
            <p>
              Pendakian, pendidikan dasar, latihan lapangan, bakti lingkungan, dan perjalanan
              lintas angkatan membentuk persaudaraan yang tetap hidup jauh setelah masa sekolah selesai.
            </p>

            <div className="khome-values">
              <span>PERSAUDARAAN</span>
              <span>KEBERANIAN</span>
              <span>TANGGUNG JAWAB</span>
              <span>KEPEDULIAN ALAM</span>
            </div>
          </div>
        </div>
      </section>

      <section className="khome-moments">
        <div className="shell">
          <div className="khome-moments-head">
            <div>
              <div className="khome-section-kicker khome-section-kicker-light">02 · MOMEN KEBERSAMAAN</div>
              <h2>Naik bersama. Bertahan bersama. Pulang membawa cerita.</h2>
            </div>
            <p>
              Arsip KAPPAL menyimpan pendakian, pendidikan dasar, latihan, bakti lingkungan,
              hingga momen sederhana yang mempertemukan anggota dari satu generasi ke generasi berikutnya.
            </p>
          </div>

          <div className="khome-photo-story">
            <article
              className="khome-photo-card khome-photo-card-main"
              style={{ backgroundImage: `url(${HOME_PHOTOS.ridge})` }}
            >
              <div className="khome-photo-overlay" />
              <div className="khome-photo-copy">
                <span>JEJAK · PENDAKIAN</span>
                <h3>Berjalan bersama sampai kembali bersama.</h3>
              </div>
            </article>

            <article
              className="khome-photo-card khome-photo-card-camp"
              style={{ backgroundImage: `url(${HOME_PHOTOS.camp})` }}
            >
              <div className="khome-photo-overlay" />
              <div className="khome-photo-copy compact">
                <span>MALAM · KEBERSAMAAN</span>
                <h3>Malam panjang, kopi hangat, cerita yang terus diingat.</h3>
              </div>
            </article>

            <article
              className="khome-photo-card khome-photo-card-trail"
              style={{ backgroundImage: `url(${HOME_PHOTOS.hike})` }}
            >
              <div className="khome-photo-overlay" />
              <div className="khome-photo-copy compact">
                <span>JALUR · PERJALANAN</span>
                <h3>Di jalur, setiap orang belajar menjaga langkah satu sama lain.</h3>
              </div>
            </article>
          </div>

        </div>
      </section>

      <section className="khome-generations">
        <div className="shell khome-generation-layout">
          <div className="khome-generation-copy">
            <div className="khome-section-kicker">03 · LINTAS GENERASI</div>
            <h2>Setiap angkatan punya nama. Setiap nama punya cerita.</h2>
            <p>
              Kenali kakak dan adik angkatan, temukan korum dan wakorum, lalu telusuri jejak
              orang-orang yang pernah tumbuh dengan nama KAPPAL yang sama.
            </p>
            <Link href="/angkatan" className="khome-text-link">
              Lihat seluruh angkatan <span>↗</span>
            </Link>
          </div>

          <div className="khome-generation-list">
            {featuredGenerations.length > 0 ? (
              featuredGenerations.map((generation, index) => (
                <Link
                  key={generation.id}
                  href={`/angkatan/${generation.slug}`}
                  className="khome-generation-row"
                >
                  <span className="khome-generation-index">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <small>{generation.code}{generation.year ? ` · ${generation.year}` : ""}</small>
                    <strong>{generation.name}</strong>
                    {(generation.meaning || generation.description) && (
                      <p>{generation.meaning || generation.description}</p>
                    )}
                  </div>
                  <div className="khome-generation-meta">
                    <span>{generation.memberCount}</span>
                    <small>ANGGOTA</small>
                  </div>
                  <b>↗</b>
                </Link>
              ))
            ) : (
              <div className="khome-empty-line">Belum ada angkatan yang dipublikasikan.</div>
            )}
          </div>
        </div>
      </section>

      <section className="khome-number">
        <div className="shell khome-number-grid">
          <div className="khome-number-visual" aria-label="Nomor rimba K 283 SN">
            <span className="khome-number-prefix">K</span>
            <strong>283</strong>
            <span className="khome-number-suffix">SN</span>
            <div className="khome-number-caption">NOMOR RIMBA · IDENTITAS ANGGOTA</div>
          </div>

          <div className="khome-number-copy">
            <div className="khome-section-kicker khome-section-kicker-light">04 · NOMOR RIMBA</div>
            <h2>Lebih dari nomor urut. <span>Ini identitas yang membawa sejarah.</span></h2>
            <p>
              Nomor rimba menghubungkan nama dengan angkatan dan perjalanan keanggotaannya.
              Direktori ini membuat lintas generasi lebih mudah saling menemukan dan mengenal.
            </p>
            <Link href="/anggota" className="khome-btn khome-btn-primary">
              Temukan anggota <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="khome-archive">
        <div className="shell">
          <div className="khome-archive-head">
            <div>
              <div className="khome-section-kicker">05 · ARSIP KENANGAN</div>
              <h2>Agar momen lama tidak hilang di galeri ponsel dan grup chat.</h2>
            </div>
            <Link href="/kenangan" className="khome-text-link">
              Buka museum digital <span>↗</span>
            </Link>
          </div>

          {featuredMemories.length > 0 ? (
            <div className="khome-memory-grid">
              {featuredMemories.map((memory, index) => {
                const image = memory.coverImageUrl || fallbackMemoryPhotos[index % fallbackMemoryPhotos.length];
                return (
                  <Link key={memory.id} href={`/kenangan/${memory.slug}`} className="khome-memory-card">
                    <div className="khome-memory-image" style={{ backgroundImage: `url(${image})` }}>
                      <div className="khome-memory-image-shade" />
                      <div className="khome-memory-date">
                        {memory.eventDate ? formatDate(memory.eventDate, "short") : "ARSIP KAPPAL"}
                      </div>
                    </div>
                    <div className="khome-memory-body">
                      <small>
                        {[memory.generationName, memory.location].filter(Boolean).join(" · ") || "ARSIP KAPPAL"}
                      </small>
                      <h3>{memory.title}</h3>
                      {memory.excerpt && <p>{memory.excerpt}</p>}
                      <span>Baca cerita ↗</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="khome-archive-empty">
              <div
                className="khome-archive-empty-photo"
                style={{ backgroundImage: `url(${HOME_PHOTOS.together})` }}
                aria-hidden="true"
              />
              <div>
                <span>ARSIP KAPPAL</span>
                <h3>Kenangan tumbuh dari perjalanan yang dijalani bersama.</h3>
                <p>Foto, catatan perjalanan, lokasi, dan dokumentasi kegiatan tersimpan sebagai jejak lintas generasi.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="khome-continuation">
        <div className="shell khome-continuation-grid">
          <div className="khome-continuation-title">
            <span>KAPPAL TERUS BERJALAN</span>
            <h2>Dari arsip, kembali menjadi aktivitas nyata.</h2>
          </div>

          <div className="khome-continuation-items">
            <div>
              <span>KAPPAL · ADVENTURE</span>
              <strong>Open Trip</strong>
              <p>Perjalanan bersama yang mempertemukan anggota, alumni, dan komunitas.</p>
            </div>
            <div>
              <span>KAPPAL · GEAR</span>
              <strong>Peralatan</strong>
              <p>Inventaris dan penyewaan perlengkapan yang dikelola untuk aktivitas bersama.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="khome-closing">
        <div className="shell khome-closing-inner">
          <span>KAPPAL</span>
          <blockquote>“Satria Wira Dharma Buana”</blockquote>
          <p>Menjaga alam. Menjaga saudara. Menjaga cerita agar tetap pulang.</p>
        </div>
      </section>
    </>
  );
}
