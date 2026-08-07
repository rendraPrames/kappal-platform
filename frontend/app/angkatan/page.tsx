import { api } from "@/lib/api";
import { GenerationCard } from "@/components/GenerationCard";
import { EmptyState } from "@/components/EmptyState";

export const metadata = { title: "Angkatan" };

const GENERATION_HERO_PHOTO =
  "https://images.unsplash.com/photo-1679934857993-18314d368740?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=75&w=2400";

export default async function GenerationsPage() {
  const generations = await api.generations();
  const totalMembers = generations.reduce((total, generation) => total + generation.memberCount, 0);

  return (
    <>
      <section className="kgen-hero">
        <div
          className="kgen-hero-photo"
          style={{ backgroundImage: `url(${GENERATION_HERO_PHOTO})` }}
          aria-hidden="true"
        />
        <div className="kgen-hero-overlay" aria-hidden="true" />
        <div className="kgen-topo" aria-hidden="true" />

        <div className="shell kgen-hero-shell">
          <div className="kgen-hero-copy">
            <div className="kgen-eyebrow">
              <span /> ARSIP GENERASI KAPPAL
            </div>
            <h1>
              Nama diwariskan.<br />
              <span>Jejak diteruskan.</span>
            </h1>
            <p>
              Setiap angkatan membawa nama, nomor rimba, kepemimpinan, dan cerita yang menjadi
              bagian dari perjalanan panjang keluarga besar KAPPAL.
            </p>
          </div>

          <div className="kgen-hero-summary" aria-label="Ringkasan angkatan KAPPAL">
            <div>
              <strong>{generations.length}</strong>
              <span>Angkatan</span>
            </div>
            <div>
              <strong>{totalMembers}</strong>
              <span>Anggota tercatat</span>
            </div>
          </div>
        </div>
      </section>

      <section className="kgen-directory">
        <div className="shell">
          <header className="kgen-directory-head">
            <div>
              <span className="kgen-index">01</span>
              <div className="kgen-kicker">LINTAS GENERASI</div>
            </div>
            <div>
              <h2>Angkatan KAPPAL</h2>
              <p>
                Telusuri setiap angkatan, kenali saudara lintas generasi, dan buka kembali
                jejak yang terhubung melalui nama serta nomor rimba.
              </p>
            </div>
          </header>

          {generations.length > 0 ? (
            <div className="kgen-list">
              {generations.map((generation, index) => (
                <GenerationCard generation={generation} index={index} key={generation.id} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada angkatan dalam arsip."
              description="Direktori angkatan belum memiliki data yang dapat ditampilkan."
            />
          )}
        </div>
      </section>
    </>
  );
}
