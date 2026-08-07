import Link from "next/link";
import { TrailMark } from "./TrailMark";

export function Footer() {
  return (
    <footer className="footer heritage-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <span className="footer-wordmark">KAPPAL</span>
          <p>Kelompok Aktivitas Pelajar Pecinta Alam dan Lingkungan.</p>
          <TrailMark className="footer-trail-mark" />
        </div>

        <div className="footer-links">
          <span>JELAJAH</span>
          <Link href="/angkatan">Angkatan</Link>
          <Link href="/anggota">Nomor Rimba</Link>
          <Link href="/kenangan">Kenangan</Link>
          <Link href="/pendiri">Elang Rimba</Link>
          <Link href="/tentang">Tentang KAPPAL</Link>
        </div>

        <div className="footer-creed-block">
          <span>SEMBOYAN KAPPAL</span>
          <strong>Satria Wira<br />Dharma Buana</strong>
          <p>Jejak lintas generasi KAPPAL.</p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>KAPPAL LINTAS GENERASI</span>
        <span>ALAM · PERSAUDARAAN · PERJALANAN</span>
      </div>
    </footer>
  );
}
