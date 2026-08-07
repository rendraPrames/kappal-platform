import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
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

        <div className="header-creed">
          <span>SEMBOYAN</span>
          <strong>Satria Wira Dharma Buana</strong>
        </div>
      </div>
    </header>
  );
}
