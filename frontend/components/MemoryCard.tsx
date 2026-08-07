import Link from "next/link";
import type { Memory } from "@/lib/types";
import { formatDate } from "@/lib/format";

export function MemoryCard({ memory, featured = false }: { memory: Memory; featured?: boolean }) {
  const metadata = [
    memory.eventDate ? formatDate(memory.eventDate, "short") : null,
    memory.location,
  ].filter(Boolean);

  return (
    <Link href={`/kenangan/${memory.slug}`} className={`memory-card heritage-memory-card${featured ? " featured" : ""}`}>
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
          {memory.eventDate && <span>{formatDate(memory.eventDate, "short")}</span>}
        </div>
      </div>
      <div className="memory-card-copy">
        {metadata.length > 0 && <div className="memory-location">{metadata.join(" · ")}</div>}
        <h3>{memory.title}</h3>
        {memory.excerpt && <p>{memory.excerpt}</p>}
        <span className="arrow-link">Buka arsip <b>↗</b></span>
      </div>
    </Link>
  );
}
