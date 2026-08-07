import Link from "next/link";
import type { Member } from "@/lib/types";

const positionLabel = {
  MEMBER: "Anggota",
  KORUM: "Korum",
  WAKORUM: "Wakorum",
} as const;

const statusLabel = {
  ACTIVE: "Aktif",
  ALUMNI: "Alumni",
  IN_MEMORIAM: "In Memoriam",
} as const;

export function MemberCard({ member }: { member: Member }) {
  const sequence = member.forestNumber.split(" ")[1] ?? "K";

  return (
    <Link href={`/anggota/${member.slug}`} className="member-card">
      <div
        className="member-photo"
        style={member.profileImageUrl ? { backgroundImage: `url(${member.profileImageUrl})` } : undefined}
      >
        {!member.profileImageUrl && <span>{sequence}</span>}
      </div>
      <div className="member-card-content">
        <div className="member-card-labels">
          <span className="forest-number">{member.forestNumber}</span>
          <span className="member-status">{statusLabel[member.status]}</span>
        </div>
        <h3>{member.fullName}</h3>
        <div className="member-card-foot">
          <span>{positionLabel[member.position]}</span>
          <b>↗</b>
        </div>
      </div>
    </Link>
  );
}
