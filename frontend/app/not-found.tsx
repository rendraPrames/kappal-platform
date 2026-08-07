import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="shell not-found-inner">
        <span>404 · JALUR TIDAK DITEMUKAN</span>
        <h1>Sepertinya kamu keluar jalur.</h1>
        <p>Halaman yang dicari tidak tersedia atau jejaknya sudah berubah.</p>
        <Link className="button button-orange" href="/">Kembali ke beranda ↗</Link>
      </div>
    </section>
  );
}
