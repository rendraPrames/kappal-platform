import Link from "next/link";
import { api } from "@/lib/api";
import { formatDate } from "@/lib/format";

export default async function MemoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const memory = await api.memory(slug);

  return (
    <>
      <section className="memory-detail-hero">
        <div className="shell memory-detail-shell">
          <Link className="back-link" href="/kenangan">← Museum digital</Link>
          <div className="memory-detail-meta">
            <span>{memory.eventDate ? formatDate(memory.eventDate) : "Tanggal belum dicatat"}</span>
            <span>{memory.location || "Lokasi belum dicatat"}</span>
          </div>
          <h1>{memory.title}</h1>
          {memory.generationName && (
            <Link className="generation-pill" href={`/angkatan/${memory.generationSlug}`}>Angkatan {memory.generationName} ↗</Link>
          )}
        </div>
      </section>

      <section className="memory-story-section">
        <div className="shell memory-story-grid">
          <aside className="memory-story-aside">
            <span>CATATAN PERJALANAN</span>
            <strong>KAPPAL</strong>
            <p>Satu fragmen dari perjalanan yang disimpan agar dapat ditemukan kembali oleh generasi berikutnya.</p>
          </aside>
          <article className="memory-story-copy">
            <p>{memory.story}</p>
          </article>
        </div>
      </section>

      {memory.assets.length > 0 && (
        <section className="section memory-assets-section">
          <div className="shell">
            <div className="asset-heading">
              <span>DOKUMENTASI</span>
              <h2>Jejak yang menyertai cerita.</h2>
            </div>
            <div className="asset-grid">
              {memory.assets.map((asset, index) => (
                <a href={asset.url} className="asset-card" key={asset.id} target="_blank" rel="noreferrer">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <small>{asset.type}</small>
                    <strong>{asset.caption || "Buka dokumentasi"}</strong>
                  </div>
                  <b>↗</b>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
