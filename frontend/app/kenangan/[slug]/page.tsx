import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";

const assetLabel = { IMAGE: "Foto", VIDEO: "Video", DOCUMENT: "Dokumen" } as const;

export default async function MemoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const memory = await api.memory(slug);
  const meta = [memory.eventDate ? formatDate(memory.eventDate) : null, memory.location].filter(Boolean);

  return (
    <>
      <section className={`archive-detail-hero${memory.coverImageUrl ? " has-cover" : ""}`}>
        {memory.coverImageUrl && <div className="archive-detail-cover" style={{ backgroundImage: `url(${memory.coverImageUrl})` }} aria-hidden="true" />}
        <div className="archive-detail-overlay" aria-hidden="true" />
        <div className="shell archive-detail-shell">
          <Link className="registry-back" href="/kenangan">← Museum digital</Link>
          <div className="archive-detail-eyebrow">ARSIP PERJALANAN KAPPAL</div>
          {meta.length > 0 && <div className="archive-detail-meta">{meta.map((item) => <span key={item}>{item}</span>)}</div>}
          <h1>{memory.title}</h1>
          {memory.generationName && <Link className="archive-generation-link" href={`/angkatan/${memory.generationSlug}`}>{memory.generationName} <b>↗</b></Link>}
        </div>
      </section>

      <section className="archive-story-section">
        <div className="shell archive-story-grid">
          <aside><span>CATATAN PERJALANAN</span><strong>KAPPAL</strong>{memory.excerpt && <p>{memory.excerpt}</p>}</aside>
          <article><p>{memory.story}</p></article>
        </div>
      </section>

      {memory.assets.length > 0 && (
        <section className="archive-assets-section">
          <div className="shell">
            <header><span>DOKUMENTASI</span><h2>Jejak yang menyertai cerita.</h2></header>
            <div className="archive-asset-grid">
              {memory.assets.map((asset, index) => (
                <a href={asset.url} className="archive-asset-card" key={asset.id} target="_blank" rel="noreferrer">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><small>{assetLabel[asset.type]}</small><strong>{asset.caption || assetLabel[asset.type]}</strong></div><b>↗</b>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
