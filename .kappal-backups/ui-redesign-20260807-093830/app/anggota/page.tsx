import { api } from "@/lib/api";
import { MemberCard } from "@/components/MemberCard";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata = { title: "Nomor Rimba" };
export default async function MembersPage({ searchParams }: { searchParams: Promise<{ q?: string; generation?: string }> }) {
  const query = await searchParams;
  const [members, generations] = await Promise.all([api.members(query.q ?? "", query.generation ?? ""), api.generations()]);
  return <section className="page shell"><SectionTitle eyebrow="NOMOR RIMBA" title="Temukan kawan lintas generasi." description="Cari berdasarkan nama atau nomor rimba. Data sensitif tidak ditampilkan di direktori publik."/><form className="search-panel"><input name="q" defaultValue={query.q} placeholder="Contoh: K 283 SN atau nama anggota"/><select name="generation" defaultValue={query.generation ?? ""}><option value="">Semua angkatan</option>{generations.map(g => <option value={g.slug} key={g.id}>{g.name}</option>)}</select><button>Cari</button></form><p className="result-count">{members.length} anggota ditemukan</p><div className="member-grid">{members.map(m => <MemberCard member={m} key={m.id}/>)}</div></section>;
}
