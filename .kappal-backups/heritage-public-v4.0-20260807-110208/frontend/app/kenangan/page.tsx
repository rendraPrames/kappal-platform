import { api } from "@/lib/api";
import { MemoryCard } from "@/components/MemoryCard";
import { EmptyState } from "@/components/EmptyState";

export const metadata = { title: "Kenangan" };

export default async function MemoriesPage() {
  const memories = await api.memories();

  return (
    <>
      <section className="page-hero page-hero-memory">
        <div className="shell page-hero-grid">
          <div>
            <div className="page-hero-index">03</div>
            <div className="hero-kicker"><span /> MUSEUM DIGITAL KAPPAL</div>
            <h1>Cerita lama.<br /><span>Tetap hidup.</span></h1>
          </div>
          <p>
            Tempat perjalanan, foto, lokasi, dan cerita kecil dari berbagai generasi disimpan sebagai satu ingatan kolektif KAPPAL.
          </p>
        </div>
      </section>

      <section className="section memory-archive-section">
        <div className="shell">
          <div className="archive-title-row">
            <div>
              <span>ARSIP &amp; KENANGAN</span>
              <h2>{memories.length} cerita tersimpan.</h2>
            </div>
            <p>Semakin banyak generasi ikut menyumbang arsip, semakin utuh perjalanan KAPPAL dapat dikenang.</p>
          </div>

          {memories.length > 0 ? (
            <div className="memory-grid archive-memory-grid">
              {memories.map((memory, index) => (
                <MemoryCard memory={memory} featured={index % 5 === 0} key={memory.id} />
              ))}
            </div>
          ) : (
            <EmptyState title="Belum ada cerita di museum digital." description="Foto, dokumen, dan kisah perjalanan akan muncul di sini ketika arsip mulai dikumpulkan." />
          )}
        </div>
      </section>
    </>
  );
}
