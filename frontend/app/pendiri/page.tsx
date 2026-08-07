import Link from "next/link";
import { api } from "@/lib/api";

export const metadata = { title: "Elang Rimba · Pendiri" };

export default async function FoundersPage() {
  const [founders, generations] = await Promise.all([api.founders(), api.generations()]);
  const firstGeneration = generations[0];
  const lastGeneration = generations[generations.length - 1];

  return (
    <>
      <section className="founders-hero">
        <div className="shell founders-hero-grid">
          <div>
            <div className="founders-eyebrow"><span /> INSTRUKTUR / PENDIRI</div>
            <h1>ELANG<br /><span>RIMBA.</span></h1>
          </div>
          <div className="founders-hero-copy">
            <strong>{String(founders.length).padStart(2, "0")}</strong>
            <p>Lima nama tercatat dalam arsip KAPPAL sebagai Instruktur/Pendiri Elang Rimba.</p>
          </div>
        </div>
      </section>

      <section className="founders-directory">
        <div className="shell">
          <header className="founders-directory-head">
            <span>AWAL PERJALANAN</span>
            <h2>Nama yang berada di titik awal.</h2>
            <p>Dari Elang Rimba, jejak organisasi diteruskan menjadi angkatan-angkatan KAPPAL lintas tahun Pendidikan Dasar.</p>
          </header>

          <div className="founders-cards">
            {founders.map((founder, index) => (
              <article className="founder-card" key={founder.id}>
                <div className="founder-card-no">{String(index + 1).padStart(2, "0")}</div>
                <div className="founder-card-mark">{founder.nickname?.slice(0, 2).toUpperCase() ?? "ER"}</div>
                <div className="founder-card-copy">
                  <span>{founder.groupName}</span>
                  <h3>{founder.fullName}</h3>
                  {founder.nickname && <strong>{founder.nickname}</strong>}
                  <small>{founder.role}</small>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="founders-generation-bridge">
        <div className="shell founders-generation-grid">
          <div>
            <span>JEJAK GENERASI</span>
            <h2>{firstGeneration?.year ?? "2000"} — {lastGeneration?.year ?? "2023"}</h2>
          </div>
          <div className="founders-generation-copy">
            <p>
              Arsip angkatan KAPPAL yang tercatat dimulai dari <strong>{firstGeneration?.name ?? "WANARA"}</strong>
              {firstGeneration?.year ? ` pada PD ${firstGeneration.year}` : ""} dan berlanjut hingga <strong>{lastGeneration?.name ?? "KELABANG"}</strong>
              {lastGeneration?.year ? ` pada PD ${lastGeneration.year}` : ""}.
            </p>
            <Link href="/angkatan">Telusuri seluruh angkatan <b>↗</b></Link>
          </div>
        </div>
      </section>
    </>
  );
}
