import Link from "next/link";
import { TrailMark } from "@/components/TrailMark";

export const metadata = { title: "Tentang" };

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="shell about-hero-grid">
          <div>
            <div className="page-hero-index orange-index">04</div>
            <div className="hero-kicker"><span /> TENTANG KAPPAL</div>
            <h1>Lebih dari nama.<br /><span>Lebih dari satu masa.</span></h1>
          </div>
          <div className="about-mark">
            <TrailMark className="about-trail-mark" />
            <strong>Satria Wira<br />Dharma Buana</strong>
          </div>
        </div>
      </section>

      <section className="section section-paper about-intro-section">
        <div className="shell about-intro-grid">
          <span className="about-side-label">KELOMPOK AKTIVITAS PELAJAR<br />PECINTA ALAM DAN LINGKUNGAN</span>
          <div>
            <h2>KAPPAL adalah ruang perjalanan, pembelajaran, dan persaudaraan lintas generasi.</h2>
            <p>
              Website ini dibangun sebagai rumah digital untuk menyusun kembali jejak KAPPAL: siapa anggotanya,
              dari angkatan mana, nomor rimbanya, siapa korum dan wakorum, serta kenangan apa yang pernah mereka lalui bersama.
            </p>
            <p>
              Data sejarah organisasi yang belum terverifikasi tidak akan direka. Arsip akan tumbuh dari informasi dan dokumentasi
              yang benar-benar dikumpulkan dari anggota serta alumni.
            </p>
          </div>
        </div>
      </section>

      <section className="about-pillars-section">
        <div className="shell about-pillars-grid">
          <article>
            <span>01</span>
            <h3>Identitas</h3>
            <p>Angkatan dan nomor rimba menjadi cara utama untuk menemukan kembali hubungan lintas generasi.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Arsip</h3>
            <p>Foto, cerita, kegiatan, lokasi, dan dokumen disimpan supaya tidak hilang ketika berpindah generasi.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Persaudaraan</h3>
            <p>Direktori dibangun untuk mendekatkan kembali anggota tanpa membuka data pribadi yang seharusnya tetap privat.</p>
          </article>
          <article>
            <span>04</span>
            <h3>Perjalanan baru</h3>
            <p>Ke depan, platform dapat menjadi pintu kegiatan bersama seperti open trip dan pengelolaan perlengkapan.</p>
          </article>
        </div>
      </section>

      <section className="about-creed-section">
        <div className="shell about-creed-grid">
          <span>SEMBOYAN KAPPAL</span>
          <h2>Satria Wira<br />Dharma Buana</h2>
          <Link href="/angkatan" className="button button-black">Jelajahi lintas generasi <b>↗</b></Link>
        </div>
      </section>
    </>
  );
}
