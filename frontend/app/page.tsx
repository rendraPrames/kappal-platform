import Link from "next/link";
import { api } from "@/lib/api";
import { SectionTitle } from "@/components/SectionTitle";

export default async function Home() {
  const [stats, generations, memories] = await Promise.all([api.stats(), api.generations(), api.memories()]);
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <div className="eyebrow">KAPPAL · LINTAS GENERASI</div>
            <h1>Jejak boleh berlalu.<br/><em>Persaudaraan tetap pulang.</em></h1>
            <p className="hero-copy">Ruang digital untuk mengenal anggota lintas angkatan, menjaga nomor rimba, dan menyimpan perjalanan KAPPAL agar tidak hilang bersama waktu.</p>
            <div className="actions"><Link className="button primary" href="/anggota">Cari nomor rimba</Link><Link className="button ghost" href="/kenangan">Buka arsip kenangan</Link></div>
          </div>
          <div className="hero-card">
            <span className="compass">✦</span>
            <p>Nomor Rimba</p><strong>K 283 SN</strong><small>KAPPAL · 283 · SABANARA</small>
          </div>
        </div>
      </section>

      <section className="stats shell">
        <div><strong>{stats.generations}</strong><span>Angkatan</span></div>
        <div><strong>{stats.members}</strong><span>Anggota tersimpan</span></div>
        <div><strong>{stats.memories}</strong><span>Kenangan</span></div>
      </section>

      <section className="section shell">
        <SectionTitle eyebrow="ANGKATAN" title="Satu organisasi, banyak cerita." description="Setiap angkatan memiliki identitas, anggota, pemimpin, dan cerita yang menjadi bagian dari sejarah KAPPAL." />
        <div className="generation-grid">
          {generations.slice(0, 6).map(g => <Link href={`/angkatan/${g.slug}`} className="generation-card" key={g.id}><span>{g.year ?? "—"}</span><h3>{g.name}</h3><p>{g.meaning ?? "Cerita angkatan akan segera dilengkapi."}</p><small>{g.memberCount} anggota · kode {g.code}</small></Link>)}
        </div>
        <Link className="text-link" href="/angkatan">Lihat semua angkatan →</Link>
      </section>

      <section className="section memory-section">
        <div className="shell">
          <SectionTitle eyebrow="MUSEUM DIGITAL" title="Tempat kenangan tidak lagi tercecer." description="Foto lama, cerita perjalanan, dokumen, dan momen kecil dapat diwariskan kepada generasi berikutnya." />
          <div className="memory-grid">
            {memories.slice(0, 3).map(m => <Link href={`/kenangan/${m.slug}`} className="memory-card" key={m.id}><div className="memory-image">{m.generationName?.slice(0,2) ?? "KA"}</div><div><span>{m.eventDate ?? "Arsip KAPPAL"}</span><h3>{m.title}</h3><p>{m.excerpt}</p></div></Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
