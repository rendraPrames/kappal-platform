import Link from "next/link";
import { api } from "@/lib/api";
import { MemberCard } from "@/components/MemberCard";
import { EmptyState } from "@/components/EmptyState";

export default async function GenerationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const generation = await api.generation(slug);
  const korum = generation.members.find((member) => member.position === "KORUM");
  const wakorum = generation.members.find((member) => member.position === "WAKORUM");

  return (
    <>
      <section className="generation-detail-hero">
        <div className="shell generation-detail-grid">
          <div>
            <Link className="back-link back-link-dark" href="/angkatan">← Semua angkatan</Link>
            <div className="generation-detail-label">ANGKATAN · {generation.code}</div>
            <h1>{generation.name}</h1>
            <p className="generation-meaning">{generation.meaning || "Makna nama angkatan belum dicatat."}</p>
          </div>
          <div className="generation-seal">
            <span>{generation.code}</span>
            <strong>{generation.year ?? "—"}</strong>
            <small>KAPPAL</small>
          </div>
        </div>
      </section>

      <section className="section section-paper generation-story-section">
        <div className="shell detail-grid">
          <article className="story-column">
            <span className="content-label">CERITA ANGKATAN</span>
            <h2>Bagian dari perjalanan besar KAPPAL.</h2>
            <p>{generation.description || "Cerita, latar belakang, dan perjalanan angkatan ini belum dilengkapi."}</p>
          </article>
          <aside className="detail-facts">
            <div><span>Kode angkatan</span><strong>{generation.code}</strong></div>
            <div><span>Tahun</span><strong>{generation.year ?? "Belum dicatat"}</strong></div>
            <div><span>Korum</span><strong>{korum?.fullName ?? "Belum diisi"}</strong></div>
            <div><span>Wakorum</span><strong>{wakorum?.fullName ?? "Belum diisi"}</strong></div>
            <div><span>Jumlah anggota</span><strong>{generation.members.length}</strong></div>
          </aside>
        </div>
      </section>

      <section className="section members-section-dark">
        <div className="shell">
          <div className="section-heading-row">
            <div className="section-title inverse">
              <div className="section-kicker"><span /> NOMOR RIMBA · {generation.code}</div>
              <h2>Saudara satu angkatan.</h2>
              <p>Anggota yang sudah tercatat dalam arsip digital {generation.name}.</p>
            </div>
            <span className="large-count">{String(generation.members.length).padStart(2, "0")}</span>
          </div>

          {generation.members.length > 0 ? (
            <div className="member-grid">
              {generation.members.map((member) => <MemberCard member={member} key={member.id} />)}
            </div>
          ) : (
            <EmptyState title="Data anggota belum tersedia." description="Nomor rimba angkatan ini akan muncul setelah proses pendataan dimulai." />
          )}
        </div>
      </section>
    </>
  );
}
