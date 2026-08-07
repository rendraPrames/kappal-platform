import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate, memberPositionLabel, memberStatusLabel } from "@/lib/format";

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = await api.member(slug);
  const numberParts = member.forestNumber.split(" ");
  const prefix = numberParts[0] ?? "K";
  const sequence = numberParts[1] ?? "—";
  const code = numberParts[2] ?? "—";

  const facts = [
    { label: "Angkatan", value: member.generationName, href: `/angkatan/${member.generationSlug}` },
    { label: "Peran angkatan", value: memberPositionLabel(member.position) },
    { label: "Status", value: memberStatusLabel(member.status) },
    member.city ? { label: "Domisili", value: member.city } : null,
    member.profession ? { label: "Profesi", value: member.profession } : null,
    member.joinedAt ? { label: "Bergabung", value: formatDate(member.joinedAt) } : null,
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <>
      <section className="registry-detail-hero">
        <div className="shell">
          <Link className="registry-back" href="/anggota">← Direktori nomor rimba</Link>
          <div className="registry-detail-grid">
            <div className="registry-number-poster">
              <small>{prefix}</small><strong>{sequence}</strong><small>{code}</small>
              <span>{member.generationName}</span>
            </div>
            <div className="registry-detail-copy">
              <div className="registry-detail-eyebrow">MEMBER OF KAPPAL · {member.generationName}</div>
              <span className="registry-detail-number">{member.forestNumber}</span>
              <h1>{member.fullName}</h1>
              {member.bio ? <p>{member.bio}</p> : <p>Anggota KAPPAL dari angkatan {member.generationName}, tercatat dengan nomor rimba {member.forestNumber}.</p>}
              <div className="registry-detail-tags"><span>{memberStatusLabel(member.status)}</span><span>{memberPositionLabel(member.position)}</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="registry-detail-facts">
        <div className="shell registry-detail-facts-grid">
          <div className="registry-detail-identity">
            <span>IDENTITAS RIMBA</span>
            <h2>{member.forestNumber}</h2>
            <p>Nomor rimba menghubungkan identitas anggota dengan angkatan {member.generationName}.</p>
          </div>
          <div className="registry-fact-list">
            {facts.map((fact) => (
              <div key={fact.label}><span>{fact.label}</span>{fact.href ? <Link href={fact.href}>{fact.value} <b>↗</b></Link> : <strong>{fact.value}</strong>}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
