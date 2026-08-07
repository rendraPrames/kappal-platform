export type Stats = { generations: number; members: number; memories: number };

export type Generation = {
  id: string;
  number: number | null;
  name: string;
  code: string;
  slug: string;
  year: number | null;
  meaning: string | null;
  description: string | null;
  korumName: string | null;
  wakorumName: string | null;
  emblemUrl: string | null;
  coverImageUrl: string | null;
  memberCount: number;
};

export type Member = {
  id: string;
  fullName: string;
  slug: string;
  forestNumber: string;
  generationName: string;
  generationSlug: string;
  position: "MEMBER" | "KORUM" | "WAKORUM";
  status: "ACTIVE" | "ALUMNI" | "IN_MEMORIAM";
  profileImageUrl: string | null;
};

export type GenerationDetail = Omit<Generation, "memberCount"> & { members: Member[] };

export type MemberDetail = Member & {
  generationId: string;
  bio: string | null;
  city: string | null;
  profession: string | null;
  joinedAt: string | null;
};

export type Founder = {
  id: string;
  fullName: string;
  nickname: string | null;
  role: string;
  groupName: string | null;
};

export type Memory = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  eventDate: string | null;
  location: string | null;
  coverImageUrl: string | null;
  generationName: string | null;
  generationSlug: string | null;
};

export type MemoryDetail = Memory & {
  story: string;
  assets: {
    id: string;
    type: "IMAGE" | "VIDEO" | "DOCUMENT";
    url: string;
    caption: string | null;
    sortOrder: number;
  }[];
};
