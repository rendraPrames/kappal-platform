import Link from "next/link";
import type { Memory } from "@/lib/types";
import { formatDate } from "@/lib/format";

export function MemoryCard({ memory, featured = false }: { memory: Memory; featured?: boolean }) {
  return (
    <Link href={`/kenangan/${memory.slug}`} className={`memory-card${featured ? " featured" : ""}`}>
      <div
        className={`memory-visual${memory.coverImageUrl ? " has-image" : ""}`}
        style={memory.coverImageUrl ? { backgroundImage: `url(${memory.coverImageUrl})` } : undefined}
      >
        {!memory.coverImageUrl && (
          <>
            <span className="memory-ghost-code">{memory.generationName?.slice(0, 2).toUpperCase() ?? "KA"}</span>
            <span className="memory-mountain" aria-hidden="true">/\/\/\</span>
          </>
        )}
        <div className="memory-visual-meta">
          <span>{memory.generationName ?? "Lintas Angkatan"}</span>
          <span>{memory.eventDate ? formatDate(memory.eventDate, "short") : "Arsip KAPPAL"}</span>
        </div>
      </div>
      <div className="memory-card-copy">
        <div className="memory-location">{memory.location ?? "Lokasi belum dicatat"}</div>
        <h3>{memory.title}</h3>
        <p>{memory.excerpt || "Satu potongan perjalanan KAPPAL yang disimpan untuk generasi berikutnya."}</p>
        <span className="arrow-link">Baca cerita <b>↗</b></span>
      </div>
    </Link>
  );
}
