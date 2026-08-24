import type {
  Generation,
  Member,
  Memory,
  MemoryDetail,
  Founder,
} from "@/lib/types";

const API =
  process.env.API_BASE_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "http://localhost:8080";

async function request<T = unknown>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const headers = new Headers(init?.headers);

  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));

    throw new Error(
      body.message || `API request failed (${response.status}).`,
    );
  }

  return response.json() as Promise<T>;
}

export const api = {
  generations: (q = "") =>
    request<Generation[]>(
      `/api/public/generations${
        q ? `?q=${encodeURIComponent(q)}` : ""
      }`,
    ),

  generation: (slug: string) =>
    request<Generation & { members: Member[] }>(
      `/api/public/generations/${encodeURIComponent(slug)}`,
    ),

  members: (q = "", generation = "") =>
    request<Member[]>(
      `/api/public/members?q=${encodeURIComponent(
        q,
      )}&generation=${encodeURIComponent(generation)}`,
    ),

  member: (slug: string) =>
    request<
      Member & {
        bio: string | null;
        city: string | null;
        profession: string | null;
        joinedAt: string | null;
      }
    >(
      `/api/public/members/${encodeURIComponent(slug)}`,
    ),

  memories: (generation = "", year?: number) => {
    const params = new URLSearchParams();

    if (generation) {
      params.set("generation", generation);
    }

    if (year !== undefined) {
      params.set("year", String(year));
    }

    const query = params.toString();

    return request<Memory[]>(
      `/api/public/memories${query ? `?${query}` : ""}`,
    );
  },

  memory: (slug: string) =>
    request<MemoryDetail>(
      `/api/public/memories/${encodeURIComponent(slug)}`,
    ),

  founders: () =>
    request<Founder[]>("/api/public/founders"),

  stats: () =>
    request<{
      generations: number;
      members: number;
      memories: number;
    }>("/api/public/stats"),
};
