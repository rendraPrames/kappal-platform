import Link from "next/link";
import { api } from "@/lib/api";
import { MemoryCard } from "@/components/MemoryCard";
import { EmptyState } from "@/components/EmptyState";

export const metadata = { title: "Kenangan" };

export default async function MemoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ generation?: string; year?: string }>;
}) {
  const query = await searchParams;
const parsedYear = query.year ? Number(query.year) : undefined;
const year =
  parsedYear !== undefined && Number.isFinite(parsedYear)
    ? parsedYear
    : undefined;

const [memories, allMemories, generations] = await Promise.all([
  api.memories(query.generation ?? "", year),
  api.memories(),
  api.generations(),
]);

  const years = Array.from(new Set(allMemories.flatMap((memory) => memory.eventDate ? [Number(memory.eventDate.slice(0, 4))] : []))).sort((a, b) => b - a);
  const hasFilter = Boolean(query.generation || query.year);
  const selectedGeneration = generations.find((generation) => generation.slug === query.generation);

  return (
    <>
      <section className="archive-hero">
        <div className="shell archive-hero-grid">
          <div>
            <div className="archive-eyebrow"><span /> MUSEUM DIGITAL KAPPAL</div>
            <h1>Cerita perjalanan.<br /><span>Jejak yang tetap pulang.</span></h1>
          </div>
          <p>Arsip publik untuk foto, cerita, lokasi, dan dokumentasi kegiatan KAPPAL lintas generasi.</p>
        </div>
      </section>

      <section className="archive-filter-section">
        <div className="shell">
          <form className="archive-filter-panel">
            <label><span>ANGKATAN</span><select name="generation" defaultValue={query.generation ?? ""}><option value="">Semua angkatan</option>{generations.map((generation) => <option value={generation.slug} key={generation.id}>{generation.name}</option>)}</select></label>
            <label><span>TAHUN</span><select name="year" defaultValue={query.year ?? ""}><option value="">Semua tahun</option>{years.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
            <button type="submit">Tampilkan <b>↗</b></button>
          </form>
        </div>
      </section>

      <section className="archive-directory">
        <div className="shell">
          <header className="archive-directory-head">
            <div><span>ARSIP PUBLIK</span><h2>{memories.length} kenangan{selectedGeneration ? ` · ${selectedGeneration.name}` : ""}</h2></div>
            {hasFilter && <Link href="/kenangan">Tampilkan semua ×</Link>}
          </header>

          {memories.length > 0 ? (
            <div className="memory-grid archive-memory-grid">{memories.map((memory, index) => <MemoryCard memory={memory} featured={index % 5 === 0} key={memory.id} />)}</div>
          ) : (
            <EmptyState
              title={hasFilter ? "Tidak ada arsip pada filter ini." : "Belum ada kenangan yang dipublikasikan."}
              description={hasFilter ? "Pilih angkatan atau tahun lain untuk menelusuri arsip." : "Museum digital menampilkan dokumentasi KAPPAL yang sudah tercatat dan berstatus publik."}
            />
          )}
        </div>
      </section>
    </>
  );
}
