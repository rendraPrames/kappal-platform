import type {
  Founder,
  Generation,
  GenerationDetail,
  Member,
  MemberDetail,
  Memory,
  MemoryDetail,
  Stats,
} from "./types";

const API = process.env.BACKEND_URL ?? "http://localhost:8080";

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${API}${path}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`KAPPAL API error: ${response.status}`);
  return response.json() as Promise<T>;
}

export const api = {
  stats: () => get<Stats>("/api/public/stats"),
  generations: () => get<Generation[]>("/api/public/generations"),
  generation: (slug: string) =>
    get<GenerationDetail>(`/api/public/generations/${encodeURIComponent(slug)}`),
  founders: () => get<Founder[]>("/api/public/founders"),
  members: (q = "", generation = "") => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (generation) params.set("generation", generation);
    const suffix = params.size ? `?${params}` : "";
    return get<Member[]>(`/api/public/members${suffix}`);
  },
  member: (slug: string) =>
    get<MemberDetail>(`/api/public/members/${encodeURIComponent(slug)}`),
  memories: (generation = "", year?: number | null) => {
    const params = new URLSearchParams();
    if (generation) params.set("generation", generation);
    if (year) params.set("year", String(year));
    const suffix = params.size ? `?${params}` : "";
    return get<Memory[]>(`/api/public/memories${suffix}`);
  },
  memory: (slug: string) =>
    get<MemoryDetail>(`/api/public/memories/${encodeURIComponent(slug)}`),
};
