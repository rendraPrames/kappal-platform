import Link from "next/link";
import { api } from "@/lib/api";
import { TrailMark } from "@/components/TrailMark";

export const metadata = { title: "Tentang" };

export default async function AboutPage() {
  const [founders, generations, stats] = await Promise.all([api.founders(), api.generations(), api.stats()]);
  const firstGeneration = generations[0];
  const lastGeneration = generations[generations.length - 1];

  return (
    <>
      <section className="about-hero heritage-about-hero">
        <div className="shell about-hero-grid">
          <div>
            <div className="page-hero-index orange-index">04</div>
            <div className="hero-kicker"><span /> TENTANG KAPPAL</div>
            <h1>Alam, perjalanan,<br /><span>dan persaudaraan.</span></h1>
          </div>
          <div className="about-mark">
            <TrailMark className="about-trail-mark" />
            <strong>Satria Wira<br />Dharma Buana</strong>
          </div>
        </div>
      </section>

      <section className="heritage-about-intro">
        <div className="shell heritage-about-intro-grid">
          <div className="heritage-about-label">KELOMPOK AKTIVITAS PELAJAR<br />PECINTA ALAM DAN LINGKUNGAN</div>
          <div>
            <h2>KAPPAL menghubungkan perjalanan di alam dengan persaudaraan yang terus hidup lintas generasi.</h2>
            <p>
              Identitas setiap generasi tercatat melalui nama angkatan, tahun Pendidikan Dasar, Korum, dan nomor rimba anggota.
              Jejak tersebut menjadi penghubung antara anggota yang pernah tumbuh dalam organisasi yang sama pada masa yang berbeda.
            </p>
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
            <span>ELANG RIMBA</span>
            <h2>Instruktur / Pendiri.</h2>
            <p>Lima nama tercatat sebagai bagian dari awal perjalanan KAPPAL.</p>
            <Link href="/pendiri">Lihat jejak pendiri <b>↗</b></Link>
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
          <article><span>01</span><h3>Alam</h3><p>Ruang belajar untuk membaca kondisi, mengenal batas, dan bertanggung jawab terhadap lingkungan.</p></article>
          <article><span>02</span><h3>Persaudaraan</h3><p>Perjalanan dijalani dengan menjaga kawan, membangun kepercayaan, dan membawa hubungan itu lintas generasi.</p></article>
          <article><span>03</span><h3>Identitas</h3><p>Nama angkatan dan nomor rimba menyimpan hubungan antara anggota dengan generasi tempat ia bertumbuh.</p></article>
          <article><span>04</span><h3>Jejak</h3><p>Cerita, dokumentasi, dan kegiatan menjadi arsip bersama yang dapat ditelusuri kembali oleh keluarga besar KAPPAL.</p></article>
        </div>
      </section>

      <section className="about-creed-section heritage-about-creed">
        <div className="shell about-creed-grid">
          <span>SEMBOYAN KAPPAL</span>
          <h2>Satria Wira<br />Dharma Buana</h2>
          <Link href="/angkatan" className="button button-black">Jelajahi lintas generasi <b>↗</b></Link>
        </div>
      </section>
    </>
  );
}
