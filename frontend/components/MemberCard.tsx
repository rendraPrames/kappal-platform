import Link from "next/link";
import type { Member } from "@/lib/types";

export function MemberCard({ member }: { member: Member }) {
  return (
    <Link href={`/anggota/${member.slug}`} className="member-card">
      <div className="avatar">{member.forestNumber.split(" ")[1]}</div>
      <div><span className="forest-number">{member.forestNumber}</span><h3>{member.fullName}</h3><p>{member.position === "MEMBER" ? "Anggota" : member.position}</p></div>
    </Link>
  );
}
