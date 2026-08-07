import Link from "next/link";
import { api } from "@/lib/api";
import { memberPositionLabel, memberStatusLabel } from "@/lib/format";

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = await api.member(slug);
  const numberParts = member.forestNumber.split(" ");
  const sequence = numberParts[1] ?? "K";

  return (
    <>
      <section className="member-profile-hero">
        <div className="shell">
          <Link className="back-link" href="/anggota">← Direktori nomor rimba</Link>
          <div className="member-profile-grid">
            <div
              className={`member-profile-photo${member.profileImageUrl ? " has-image" : ""}`}
              style={member.profileImageUrl ? { backgroundImage: `url(${member.profileImageUrl})` } : undefined}
            >
              {!member.profileImageUrl && <strong>{sequence}</strong>}
              <span className="photo-number">{member.forestNumber}</span>
            </div>

            <div className="member-profile-copy">
              <div className="hero-kicker"><span /> MEMBER OF KAPPAL</div>
              <span className="profile-forest-number">{member.forestNumber}</span>
              <h1>{member.fullName}</h1>
              <p>{member.bio || "Profil anggota ini belum dilengkapi. Data akan bertambah seiring proses pendataan lintas generasi."}</p>
              <div className="profile-tags">
                <span>{memberStatusLabel(member.status)}</span>
                <span>{memberPositionLabel(member.position)}</span>
                <span>{member.generationName}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-paper member-profile-details">
        <div className="shell profile-detail-grid">
          <div className="profile-identity-block">
            <span>IDENTITAS RIMBA</span>
            <div className="profile-number-lockup">
              <small>{numberParts[0] ?? "K"}</small>
              <strong>{sequence}</strong>
              <small>{numberParts[2] ?? "—"}</small>
            </div>
            <p>Nomor rimba menjadi penghubung antara identitas anggota dan angkatannya di dalam arsip KAPPAL.</p>
          </div>

          <div className="profile-facts-grid">
            <div><span>Angkatan</span><Link href={`/angkatan/${member.generationSlug}`}>{member.generationName} ↗</Link></div>
            <div><span>Peran angkatan</span><strong>{memberPositionLabel(member.position)}</strong></div>
            <div><span>Status</span><strong>{memberStatusLabel(member.status)}</strong></div>
            <div><span>Domisili</span><strong>{member.city || "Privat / belum diisi"}</strong></div>
            <div><span>Profesi</span><strong>{member.profession || "Belum diisi"}</strong></div>
            <div><span>Bergabung</span><strong>{member.joinedAt || "Belum dicatat"}</strong></div>
          </div>
        </div>
      </section>
    </>
  );
}
