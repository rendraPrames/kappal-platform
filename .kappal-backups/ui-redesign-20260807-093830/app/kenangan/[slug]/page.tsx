import Link from "next/link";
import { api } from "@/lib/api";

export default async function MemoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const memory = await api.memory(slug);
  return <section className="page shell article-page"><Link className="back" href="/kenangan">← Semua kenangan</Link><div className="article-head"><span>{memory.eventDate ?? "ARSIP KAPPAL"} {memory.location ? `· ${memory.location}` : ""}</span><h1>{memory.title}</h1>{memory.generationName && <Link href={`/angkatan/${memory.generationSlug}`}>Angkatan {memory.generationName}</Link>}</div><article className="prose article-body"><p>{memory.story}</p></article>{memory.assets.length > 0 && <div className="asset-grid">{memory.assets.map(a => <a href={a.url} key={a.id} target="_blank" rel="noreferrer">{a.caption ?? a.type}</a>)}</div>}</section>;
}
