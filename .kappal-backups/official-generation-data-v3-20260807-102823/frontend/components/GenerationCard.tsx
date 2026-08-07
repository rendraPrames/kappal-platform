import Link from "next/link";
import type { Generation } from "@/lib/types";

export function GenerationCard({ generation, index = 0 }: { generation: Generation; index?: number }) {
  const story = generation.meaning || generation.description;

  return (
    <Link href={`/angkatan/${generation.slug}`} className="kgen-card">
      <div className="kgen-card-index">{String(index + 1).padStart(2, "0")}</div>

      <div className="kgen-card-main">
        <div className="kgen-card-overline">
          <span>{generation.code}</span>
          {generation.year && <span>{generation.year}</span>}
        </div>
        <h3>{generation.name}</h3>
        {story && <p>{story}</p>}
      </div>

      <div
        className={`kgen-card-visual${generation.coverImageUrl ? " has-cover" : ""}`}
        style={generation.coverImageUrl ? { backgroundImage: `url(${generation.coverImageUrl})` } : undefined}
        aria-hidden="true"
      >
        {!generation.coverImageUrl && <strong>{generation.code}</strong>}
      </div>

      <div className="kgen-card-meta">
        <div>
          <strong>{generation.memberCount}</strong>
          <span>Anggota</span>
        </div>
        <span className="kgen-card-open">Buka angkatan <b>↗</b></span>
      </div>
    </Link>
  );
}
