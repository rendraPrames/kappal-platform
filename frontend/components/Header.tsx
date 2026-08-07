import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell nav">
        <Link className="brand" href="/">
          <span className="brand-mark">K</span>
          <span><strong>KAPPAL</strong><small>Lintas Generasi</small></span>
        </Link>
        <nav>
          <Link href="/angkatan">Angkatan</Link>
          <Link href="/anggota">Nomor Rimba</Link>
          <Link href="/kenangan">Kenangan</Link>
        </nav>
      </div>
    </header>
  );
}
