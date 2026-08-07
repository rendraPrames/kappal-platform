import Link from "next/link";
import { api } from "@/lib/api";
import { MemberCard } from "@/components/MemberCard";

export default async function GenerationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const generation = await api.generation(slug);
  const korum = generation.members.find(m => m.position === "KORUM");
  const wakorum = generation.members.find(m => m.position === "WAKORUM");
  return <section className="page shell"><Link className="back" href="/angkatan">← Semua angkatan</Link><div className="generation-hero"><span>ANGKATAN {generation.year ?? "KAPPAL"}</span><h1>{generation.name}</h1><p>{generation.meaning}</p></div><div className="detail-grid"><article className="prose"><h2>Tentang angkatan</h2><p>{generation.description}</p></article><aside className="facts"><div><span>Kode</span><strong>{generation.code}</strong></div><div><span>Korum</span><strong>{korum?.fullName ?? "Belum diisi"}</strong></div><div><span>Wakorum</span><strong>{wakorum?.fullName ?? "Belum diisi"}</strong></div><div><span>Anggota</span><strong>{generation.members.length}</strong></div></aside></div><div className="subsection"><h2>Anggota {generation.name}</h2><div className="member-grid">{generation.members.map(m => <MemberCard member={m} key={m.id}/>)}</div></div></section>;
}
