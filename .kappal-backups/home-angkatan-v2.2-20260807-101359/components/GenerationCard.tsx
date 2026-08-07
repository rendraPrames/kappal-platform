import Link from "next/link";
import type { Generation } from "@/lib/types";

export function GenerationCard({ generation, index = 0 }: { generation: Generation; index?: number }) {
  return (
    <Link href={`/angkatan/${generation.slug}`} className="generation-card">
      <div className="generation-card-topline">
        <span className="generation-index">{String(index + 1).padStart(2, "0")}</span>
        <span>{generation.year ?? "TAHUN BELUM DICATAT"}</span>
      </div>
      <div className="generation-card-body">
        <span className="generation-code">{generation.code}</span>
        <h3>{generation.name}</h3>
        <p>{generation.meaning || generation.description || "Cerita angkatan ini akan segera dilengkapi."}</p>
      </div>
      <div className="generation-card-meta">
        <span>{generation.memberCount} anggota</span>
        <span className="arrow-link">Buka jejak <b>↗</b></span>
      </div>
    </Link>
  );
}
