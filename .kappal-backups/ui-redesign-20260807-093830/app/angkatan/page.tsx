import Link from "next/link";
import { api } from "@/lib/api";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata = { title: "Angkatan" };
export default async function GenerationsPage() {
  const generations = await api.generations();
  return <section className="page shell"><SectionTitle eyebrow="DIREKTORI ANGKATAN" title="Jejak dari generasi ke generasi." description="Jelajahi identitas, anggota, korum, wakorum, dan cerita setiap angkatan KAPPAL."/><div className="generation-grid">{generations.map(g => <Link href={`/angkatan/${g.slug}`} className="generation-card" key={g.id}><span>{g.year ?? "Tahun belum diisi"}</span><h3>{g.name}</h3><p>{g.description}</p><small>{g.memberCount} anggota · kode {g.code}</small></Link>)}</div></section>;
}
