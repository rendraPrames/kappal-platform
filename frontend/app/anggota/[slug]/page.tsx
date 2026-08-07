import Link from "next/link";
import { api } from "@/lib/api";

export default async function MemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const member = await api.member(slug);
  return <section className="page shell"><Link className="back" href="/anggota">← Direktori anggota</Link><div className="profile"><div className="profile-avatar">{member.forestNumber.split(" ")[1]}</div><div><span className="forest-number">{member.forestNumber}</span><h1>{member.fullName}</h1><p>{member.bio ?? "Profil anggota belum dilengkapi."}</p></div></div><div className="facts horizontal"><div><span>Angkatan</span><Link href={`/angkatan/${member.generationSlug}`}>{member.generationName}</Link></div><div><span>Peran angkatan</span><strong>{member.position}</strong></div><div><span>Status</span><strong>{member.status}</strong></div><div><span>Domisili</span><strong>{member.city ?? "Privat / belum diisi"}</strong></div></div></section>;
}
