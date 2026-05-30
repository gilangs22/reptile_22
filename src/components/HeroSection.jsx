export default function HeroSection({ search, setSearch, visibleCount, totalCount, onConsult }) {
  const quickSearches = ["Ball Python", "Sanca", "Iguana", "Salvator"];
  const hasSearch = search.trim().length > 0;

  return (
    <section className="hero">
      <div className="hero-text">
        <div className="hero-badge">Dokumentasi Jual Beli Reptil</div>
        <h1>
          Katalog Reptil <span>yang Pernah Deal.</span>
        </h1>
        <p>
          Arsip retic, python, iguana, salvator, dan perkadalan lain yang pernah ready,
          booking, atau sold. Setiap item dibuat jelas agar calon buyer bisa cek riwayat,
          kondisi, dan opsi transaksi aman.
        </p>

        <div className="hero-actions">
          <a href="#katalog" className="btn btn-primary">Lihat Katalog</a>
          <button type="button" className="btn btn-ghost" onClick={onConsult}>
            Tanya via WhatsApp
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <b>{totalCount}</b>
            <span>Dokumentasi</span>
          </div>
          <div>
            <b>2</b>
            <span>Kategori Utama</span>
          </div>
          <div>
            <b>Rekber</b>
            <span>Aman Luar Area</span>
          </div>
        </div>
      </div>

      <aside className="hero-panel">
        <div className="panel-head">
          <h2>Reptile Finder</h2>
          <span>{hasSearch ? "Filter aktif" : "Siap cari"}</span>
        </div>

        <label htmlFor="hero-search">Cari nama, jenis, morph, atau status</label>
        <div className="search-box">
          <input
            id="hero-search"
            type="text"
            placeholder="Contoh: Iguana, Ball Python, Sold"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="quick-search">
          {quickSearches.map((item) => (
            <button
              key={item}
              type="button"
              className={search.toLowerCase() === item.toLowerCase() ? "chip active" : "chip"}
              onClick={() => setSearch(item)}
            >
              {item}
            </button>
          ))}
          {hasSearch && (
            <button type="button" className="chip reset" onClick={() => setSearch("")}>
              Reset
            </button>
          )}
        </div>

        <p className="finder-result">
          Menampilkan <strong>{visibleCount}</strong> dari <strong>{totalCount}</strong> dokumentasi.
        </p>
        <p className="helper-note">
          Untuk buyer luar area, transaksi bisa diarahkan lewat jasa rekber agar aman dan bergaransi sesuai deal.
        </p>
      </aside>
    </section>
  );
}
