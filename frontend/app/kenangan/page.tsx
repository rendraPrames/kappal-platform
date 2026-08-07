import Link from "next/link";
import { api } from "@/lib/api";
import { SectionTitle } from "@/components/SectionTitle";

export const metadata = { title: "Kenangan" };
export default async function MemoriesPage() {
  const memories = await api.memories();
  return <section className="page shell"><SectionTitle eyebrow="ARSIP & KENANGAN" title="Cerita yang layak diwariskan." description="Kumpulan perjalanan, foto, kegiatan, dan potongan sejarah KAPPAL dari berbagai generasi."/><div className="memory-grid">{memories.map(m => <Link href={`/kenangan/${m.slug}`} className="memory-card" key={m.id}><div className="memory-image">{m.generationName?.slice(0,2) ?? "KA"}</div><div><span>{m.eventDate ?? "Tanggal belum dicatat"} {m.location ? `· ${m.location}` : ""}</span><h3>{m.title}</h3><p>{m.excerpt}</p></div></Link>)}</div></section>;
}
