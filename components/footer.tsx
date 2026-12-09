export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© 2024–{new Date().getFullYear()} Andre Renzo Añazco Huamanquispe</span>
        <span>Built with Next.js, hosted on Vercel</span>
      </div>
    </footer>
  );
}
