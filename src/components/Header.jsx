export default function Header({ theme, setTheme }) {
  return (
    <header className="nav">
      <a className="nav-logo" href="/">
        <span className="logo-mark">RT</span>
        <span>Reptile Trade</span>
      </a>

      <nav className="nav-menu" aria-label="Navigasi utama">
        <a href="#katalog">Katalog</a>
        <a href="#rekber">Rekber</a>
        <a href="#kontak">Kontak</a>
      </nav>

      <div className="nav-actions">
        <a className="nav-admin-btn" href="/admin">Admin</a>
        <button
          className="nav-icon-btn"
          type="button"
          onClick={() => setTheme((prev) => (prev === "light" ? "night" : "light"))}
          aria-label="Ganti tema"
        >
          {theme === "light" ? "Night" : "Light"}
        </button>
      </div>
    </header>
  );
}
