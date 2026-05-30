export function ServicesSection({ services }) {
  return (
    <section id="layanan" className="section">
      <div className="section-top">
        <div>
          <span className="section-kicker">Alur Jual Beli</span>
          <h2>Data Hewan Dibuat Jelas</h2>
          <p>Katalog ini dipakai sebagai portofolio jual beli, bukan sekadar list stok.</p>
        </div>
      </div>
      <div className="feature-grid">
        {services.map((service) => (
          <article className="feature-card" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function EscrowSection({ document }) {
  return (
    <section id="rekber" className="section escrow-section">
      <div className="escrow-copy">
        <span className="section-kicker">Aman Luar Area</span>
        <h2>Transaksi Bisa Pakai Rekber</h2>
        <p>{document.text}</p>
        <div className="escrow-points">
          {document.points.map((point) => (
            <span key={point}>{point}</span>
          ))}
        </div>
      </div>
      <figure className="escrow-proof">
        <img src={document.image} alt={document.title} loading="lazy" />
        <figcaption>{document.title}</figcaption>
      </figure>
    </section>
  );
}

export function PromoSection({ promos }) {
  return (
    <section className="section">
      <div className="section-top">
        <div>
          <span className="section-kicker">Catatan Buyer</span>
          <h2>Garansi, Bukti, dan Kesepakatan</h2>
        </div>
      </div>
      <div className="feature-grid">
        {promos.map((promo) => (
          <article key={promo.title} className="feature-card accent">
            <h3>{promo.title}</h3>
            <p>{promo.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ onConsult }) {
  return (
    <section id="kontak" className="section contact-band">
      <div>
        <span className="section-kicker">Kontak</span>
        <h2>Mau cek stok atau arsip transaksi?</h2>
        <p>Kirim nama hewan yang dicari. Admin bisa bantu kirim foto, video, detail kondisi, dan opsi rekber untuk luar area.</p>
      </div>
      <button className="btn btn-whatsapp" type="button" onClick={onConsult}>
        Chat WhatsApp
      </button>
    </section>
  );
}
