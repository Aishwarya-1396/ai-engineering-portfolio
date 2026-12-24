import Link from "next/link";

export function Footer() {
  return (
    <footer>
      <div className="container-shell footer-layout">
        <Link href="/#home" className="footer-brand"><span>A</span> AI ENGINEERING</Link>
        <p>AI Engineer · Go Backend Engineer · Enterprise Solution Builder</p>
        <p>© 2026 Portfolio</p>
      </div>
    </footer>
  );
}
