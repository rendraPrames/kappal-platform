import { api } from "@/lib/api";
import { GenerationCard } from "@/components/GenerationCard";
import { SectionTitle } from "@/components/SectionTitle";
import { EmptyState } from "@/components/EmptyState";

export const metadata = { title: "Angkatan" };

export default async function GenerationsPage() {
  const generations = await api.generations();

  return (
    <>
      <section className="page-hero page-hero-orange">
        <div className="shell page-hero-grid">
          <div>
            <div className="page-hero-index">01</div>
            <div className="hero-kicker dark-kicker"><span /> DIREKTORI ANGKATAN</div>
            <h1>Setiap angkatan<br />punya jejaknya sendiri.</h1>
          </div>
          <p>
            Jelajahi nama angkatan, kode, anggota, korum, wakorum, serta cerita yang membentuk perjalanan KAPPAL lintas generasi.
          </p>
        </div>
      </section>

      <section className="section section-paper directory-section">
        <div className="shell">
          <SectionTitle
            eyebrow="ARSIP GENERASI"
            title={`${generations.length} angkatan tercatat.`}
            description="Urutan di bawah ini akan terus bertambah seiring arsip dan data lama mulai dikumpulkan kembali."
          />
          {generations.length > 0 ? (
            <div className="generation-grid">
              {generations.map((generation, index) => (
                <GenerationCard generation={generation} index={index} key={generation.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="Belum ada angkatan yang tercatat." description="Data angkatan yang terverifikasi akan ditampilkan di halaman ini." />
          )}
        </div>
      </section>
    </>
  );
}
