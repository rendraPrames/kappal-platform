import Link from "next/link";

export function Header() {
  return (
    <header className="site-header heritage-header">
      <div className="shell nav-shell">
        <Link className="brand-lockup" href="/" aria-label="KAPPAL - Beranda">
          <span className="brand-word">KAPPAL</span>
          <span className="brand-name">Kelompok Aktivitas Pelajar<br />Pecinta Alam dan Lingkungan</span>
        </Link>

        <nav className="main-nav" aria-label="Navigasi utama">
          <Link href="/angkatan">Angkatan</Link>
          <Link href="/anggota">Nomor Rimba</Link>
          <Link href="/kenangan">Kenangan</Link>
          <Link href="/tentang">Tentang</Link>
        </nav>

        <Link href="/pendiri" className="header-creed heritage-header-creed">
          <span>ELANG RIMBA</span>
          <strong>Instruktur / Pendiri</strong>
        </Link>
      </div>
    </header>
  );
}
