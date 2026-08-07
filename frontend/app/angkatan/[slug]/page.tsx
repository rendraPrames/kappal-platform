import Link from "next/link";
import { api } from "@/lib/api";
import { MemberCard } from "@/components/MemberCard";
import { EmptyState } from "@/components/EmptyState";

export default async function GenerationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const generation = await api.generation(slug);
  const memberKorum = generation.members.find((member) => member.position === "KORUM");
  const memberWakorum = generation.members.find((member) => member.position === "WAKORUM");
  const korumName = generation.korumName || memberKorum?.fullName;
  const wakorumName = generation.wakorumName || memberWakorum?.fullName;

  return (
    <>
      <section className={`kgen-detail-hero${generation.coverImageUrl ? " has-cover" : ""}`}>
        {generation.coverImageUrl && (
          <div
            className="kgen-detail-cover"
            style={{ backgroundImage: `url(${generation.coverImageUrl})` }}
            aria-hidden="true"
          />
        )}
        <div className="kgen-detail-overlay" aria-hidden="true" />
        <div className="kgen-detail-topo" aria-hidden="true" />

        <div className="shell kgen-detail-shell">
          <div className="kgen-detail-copy">
            <Link className="kgen-back" href="/angkatan">← Semua angkatan</Link>
            <div className="kgen-detail-label">
              ANGKATAN {generation.number ? String(generation.number).padStart(2, "0") : ""} · {generation.code}
            </div>
            <h1>{generation.name}</h1>
            {generation.meaning && <p>{generation.meaning}</p>}
          </div>

          <div className="kgen-detail-mark">
            <span>{generation.code}</span>
            {generation.year && <strong>{generation.year}</strong>}
            <small>KAPPAL</small>
          </div>

          <div className="kgen-detail-rail">
            <div>
              <span>Angkatan</span>
              <strong>{generation.number ? String(generation.number).padStart(2, "0") : "—"}</strong>
            </div>
            {generation.year && (
              <div>
                <span>Tahun PD</span>
                <strong>{generation.year}</strong>
              </div>
            )}
            {korumName && (
              <div>
                <span>Korum</span>
                <strong>{korumName}</strong>
              </div>
            )}
            {!korumName && wakorumName && (
              <div>
                <span>Wakorum</span>
                <strong>{wakorumName}</strong>
              </div>
            )}
          </div>
        </div>
      </section>

      {generation.description && (
        <section className="kgen-story">
          <div className="shell kgen-story-grid">
            <div>
              <span className="kgen-story-index">01</span>
              <div className="kgen-story-kicker">CERITA ANGKATAN</div>
            </div>
            <article>
              <h2>Bagian dari perjalanan KAPPAL.</h2>
              <p>{generation.description}</p>
            </article>
          </div>
        </section>
      )}

      <section className="kgen-members">
        <div className="shell">
          <header className="kgen-members-head">
            <div>
              <div className="kgen-members-kicker">NOMOR RIMBA · {generation.code}</div>
              <h2>Saudara satu angkatan.</h2>
              <p>{generation.name} dalam direktori anggota KAPPAL.</p>
            </div>
            <strong>{String(generation.members.length).padStart(2, "0")}</strong>
          </header>

          {generation.members.length > 0 ? (
            <div className="member-grid">
              {generation.members.map((member) => (
                <MemberCard member={member} key={member.id} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Data nomor rimba belum tersedia."
              description={`Daftar anggota ${generation.name} belum masuk ke arsip digital KAPPAL.`}
            />
          )}
        </div>
      </section>
    </>
  );
}
