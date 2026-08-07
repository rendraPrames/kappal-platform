import Link from "next/link";
import { api } from "@/lib/api";
import { MemberCard } from "@/components/MemberCard";
import { EmptyState } from "@/components/EmptyState";

export const metadata = { title: "Nomor Rimba" };

export default async function MembersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; generation?: string }>;
}) {
  const query = await searchParams;
  const [members, generations] = await Promise.all([
    api.members(query.q ?? "", query.generation ?? ""),
    api.generations(),
  ]);
  const hasFilter = Boolean(query.q || query.generation);
  const selectedGeneration = generations.find((generation) => generation.slug === query.generation);

  return (
    <>
      <section className="registry-hero">
        <div className="shell registry-hero-grid">
          <div>
            <div className="registry-eyebrow"><span /> DIREKTORI NOMOR RIMBA</div>
            <h1>Nama berubah.<br /><span>Nomor rimba tetap dikenali.</span></h1>
          </div>
          <div className="registry-hero-copy">
            <p>Telusuri anggota KAPPAL melalui nama, nomor rimba, atau angkatan.</p>
            <div className="registry-format"><small>FORMAT IDENTITAS</small><strong>K · 283 · SN</strong></div>
          </div>
        </div>
      </section>

      <section className="registry-search-section">
        <div className="shell">
          <form className="registry-search-panel">
            <label>
              <span>NAMA / NOMOR RIMBA</span>
              <input name="q" defaultValue={query.q} placeholder="Cari nama atau nomor rimba" autoComplete="off" />
            </label>
            <label>
              <span>ANGKATAN</span>
              <select name="generation" defaultValue={query.generation ?? ""}>
                <option value="">Semua angkatan</option>
                {generations.map((generation) => <option value={generation.slug} key={generation.id}>{generation.number ? `${String(generation.number).padStart(2, "0")} · ` : ""}{generation.name}</option>)}
              </select>
            </label>
            <button type="submit">Telusuri <b>↗</b></button>
          </form>
        </div>
      </section>

      <section className="registry-results">
        <div className="shell">
          <header className="registry-results-head">
            <div>
              <span>DIREKTORI PUBLIK</span>
              <h2>{members.length} anggota{selectedGeneration ? ` · ${selectedGeneration.name}` : ""}</h2>
            </div>
            {hasFilter && <Link href="/anggota">Tampilkan semua ×</Link>}
          </header>

          {members.length > 0 ? (
            <div className="member-grid registry-member-grid">{members.map((member) => <MemberCard member={member} key={member.id} />)}</div>
          ) : (
            <EmptyState
              title={hasFilter ? "Tidak ada anggota yang sesuai pencarian." : "Belum ada anggota publik dalam direktori."}
              description={hasFilter ? "Ubah kata pencarian atau pilih angkatan lain." : "Direktori menampilkan anggota yang sudah tercatat dan profilnya berstatus publik."}
            />
          )}
        </div>
      </section>
    </>
  );
}
