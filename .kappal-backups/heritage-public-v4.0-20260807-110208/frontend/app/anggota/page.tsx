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

  return (
    <>
      <section className="page-hero page-hero-black member-directory-hero">
        <div className="shell page-hero-grid">
          <div>
            <div className="page-hero-index orange-index">02</div>
            <div className="hero-kicker"><span /> DIREKTORI NOMOR RIMBA</div>
            <h1>Temukan kembali<br /><span>saudara seperjalanan.</span></h1>
          </div>
          <p>
            Cari berdasarkan nama, nomor rimba, atau angkatan. Direktori publik hanya menampilkan informasi yang aman untuk dibagikan.
          </p>
        </div>
      </section>

      <section className="member-search-wrap">
        <div className="shell">
          <form className="member-search-panel">
            <label className="search-field search-field-wide">
              <span>CARI NAMA / NOMOR RIMBA</span>
              <input name="q" defaultValue={query.q} placeholder="Contoh: K 283 SN atau Rendra" />
            </label>
            <label className="search-field">
              <span>ANGKATAN</span>
              <select name="generation" defaultValue={query.generation ?? ""}>
                <option value="">Semua angkatan</option>
                {generations.map((generation) => (
                  <option value={generation.slug} key={generation.id}>{generation.name}</option>
                ))}
              </select>
            </label>
            <button className="search-button">Cari <b>↗</b></button>
          </form>
        </div>
      </section>

      <section className="section section-paper member-results-section">
        <div className="shell">
          <div className="results-heading">
            <div>
              <span>HASIL DIREKTORI</span>
              <h2>{members.length} anggota ditemukan</h2>
            </div>
            {hasFilter && <Link className="reset-link" href="/anggota">Reset pencarian ×</Link>}
          </div>

          {members.length > 0 ? (
            <div className="member-grid member-grid-light">
              {members.map((member) => <MemberCard member={member} key={member.id} />)}
            </div>
          ) : (
            <EmptyState title="Belum menemukan nomor rimba yang dicari." description="Coba gunakan nama lain, nomor rimba tanpa spasi, atau pilih angkatan yang berbeda." />
          )}
        </div>
      </section>
    </>
  );
}
