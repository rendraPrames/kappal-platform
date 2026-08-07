import Link from "next/link";
import { api } from "@/lib/api";
import { SectionTitle } from "@/components/SectionTitle";
import { GenerationCard } from "@/components/GenerationCard";
import { MemoryCard } from "@/components/MemoryCard";
import { EmptyState } from "@/components/EmptyState";
import { TrailMark } from "@/components/TrailMark";

export default async function Home() {
  const [stats, generations, memories] = await Promise.all([
    api.stats(),
    api.generations(),
    api.memories(),
  ]);

  return (
    <>
      <section className="home-hero">
        <div className="topo-lines" aria-hidden="true" />
        <div className="shell home-hero-grid">
          <div className="hero-copy-wrap">
            <div className="hero-kicker"><span /> KAPPAL · LINTAS GENERASI</div>
            <h1>
              Jejak rimba.<br />
              <span>Jejak saudara.</span>
            </h1>
            <p>
              Ruang digital KAPPAL untuk mengenal anggota lintas angkatan, menjaga identitas nomor rimba,
              dan menyimpan perjalanan agar cerita tidak putus di satu generasi.
            </p>
            <div className="hero-actions">
              <Link href="/anggota" className="button button-orange">Cari nomor rimba <b>↗</b></Link>
              <Link href="/angkatan" className="button button-dark">Jelajahi angkatan</Link>
            </div>
          </div>

          <div className="hero-identity" aria-label="Identitas KAPPAL">
            <div className="hero-identity-head">
              <span>KELOMPOK AKTIVITAS PELAJAR</span>
              <span>PECINTA ALAM &amp; LINGKUNGAN</span>
            </div>
            <div className="hero-mark-area">
              <TrailMark className="hero-trail-mark" />
              <strong>KAPPAL</strong>
            </div>
            <div className="hero-creed">
              <span>SEMBOYAN</span>
              <p>Satria Wira<br />Dharma Buana</p>
            </div>
          </div>
        </div>
        <div className="hero-edge-text" aria-hidden="true">RIMBA · PERSAUDARAAN · LINTAS GENERASI · KAPPAL ·</div>
      </section>

      <section className="orange-manifesto">
        <div className="shell manifesto-grid">
          <span className="manifesto-label">SATU NAMA.<br />BANYAK GENERASI.</span>
          <p>
            Setiap nomor menyimpan orang. Setiap angkatan menyimpan cerita. Setiap perjalanan meninggalkan
            sesuatu yang layak diteruskan.
          </p>
          <div className="manifesto-stats">
            <div><strong>{stats.generations}</strong><span>ANGKATAN</span></div>
            <div><strong>{stats.members}</strong><span>NOMOR RIMBA</span></div>
            <div><strong>{stats.memories}</strong><span>KENANGAN</span></div>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="shell">
          <div className="section-heading-row">
            <SectionTitle
              eyebrow="01 · JEJAK ANGKATAN"
              title="Dari satu generasi ke generasi berikutnya."
              description="Nama angkatan, kode, korum, wakorum, anggota, dan cerita perjalanan ditempatkan dalam satu arsip yang mudah ditelusuri."
            />
            <Link className="desktop-section-link" href="/angkatan">Semua angkatan <b>↗</b></Link>
          </div>

          {generations.length > 0 ? (
            <div className="generation-grid">
              {generations.slice(0, 6).map((generation, index) => (
                <GenerationCard generation={generation} index={index} key={generation.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="Belum ada angkatan yang dicatat." description="Arsip angkatan akan muncul di sini setelah data mulai dimasukkan." />
          )}
          <Link className="mobile-section-link" href="/angkatan">Semua angkatan <b>↗</b></Link>
        </div>
      </section>

      <section className="forest-identity-section">
        <div className="shell forest-identity-grid">
          <div className="forest-number-display">
            <span className="forest-prefix">K</span>
            <strong>283</strong>
            <span className="forest-suffix">SN</span>
          </div>
          <div className="forest-identity-copy">
            <div className="section-kicker inverse-kicker"><span /> 02 · NOMOR RIMBA</div>
            <h2>Bukan sekadar nomor.<br /><span>Ini identitas perjalanan.</span></h2>
            <p>
              Nomor rimba menghubungkan nama, angkatan, dan jejak seorang anggota KAPPAL. Direktori dibuat
              agar lintas generasi bisa saling menemukan tanpa membuka data pribadi yang sensitif.
            </p>
            <Link href="/anggota" className="button button-orange">Buka direktori anggota <b>↗</b></Link>
          </div>
        </div>
      </section>

      <section className="section section-memory-home">
        <div className="shell">
          <div className="section-heading-row memory-heading">
            <SectionTitle
              inverse
              eyebrow="03 · MUSEUM DIGITAL"
              title="Kenangan tidak lagi tercecer."
              description="Foto, cerita perjalanan, lokasi, dokumen, dan momen kecil bisa tetap ditemukan bertahun-tahun setelah kegiatan selesai."
            />
            <Link className="desktop-section-link light-link" href="/kenangan">Buka semua kenangan <b>↗</b></Link>
          </div>

          {memories.length > 0 ? (
            <div className="memory-grid home-memory-grid">
              {memories.slice(0, 3).map((memory, index) => (
                <MemoryCard memory={memory} featured={index === 0} key={memory.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="Museum digital masih kosong." description="Cerita dan dokumentasi lintas generasi akan tersusun di ruang ini." />
          )}
          <Link className="mobile-section-link light-link" href="/kenangan">Buka semua kenangan <b>↗</b></Link>
        </div>
      </section>

      <section className="section future-section">
        <div className="shell future-grid">
          <div>
            <div className="section-kicker"><span /> JEJAK BERIKUTNYA</div>
            <h2>Komunitas yang tetap hidup,<br />bukan sekadar arsip.</h2>
          </div>
          <div className="future-cards">
            <article className="future-card">
              <span>ADVENTURE</span>
              <h3>Open Trip</h3>
              <p>Ruang untuk perjalanan bersama, manifest peserta, informasi rute, dan dokumentasi setelah kegiatan.</p>
              <small>TAHAP BERIKUTNYA</small>
            </article>
            <article className="future-card inverted">
              <span>GEAR</span>
              <h3>Peralatan</h3>
              <p>Inventaris dan penyewaan perlengkapan pendakian yang bisa dikelola sebagai aktivitas komunitas.</p>
              <small>TAHAP BERIKUTNYA</small>
            </article>
          </div>
        </div>
      </section>

      <section className="closing-banner">
        <div className="shell closing-banner-inner">
          <div>
            <span>KAPPAL</span>
            <h2>Satria Wira Dharma Buana.</h2>
          </div>
          <p>Menjaga jejak. Menemukan kembali saudara. Meneruskan perjalanan.</p>
        </div>
      </section>
    </>
  );
}
