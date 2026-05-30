export default function ProductSection({
  categories,
  statusOptions,
  activeCategory,
  activeStatus,
  setActiveCategory,
  setActiveStatus,
  products,
  onSelectProduct,
  onConsultProduct,
  formatIDR
}) {
  return (
    <section id="katalog" className="section catalog-section">
      <div className="section-top">
        <div>
          <span className="section-kicker">Katalog Arsip</span>
          <h2>Retic, Python, dan Perkadalan</h2>
          <p>Pilih kategori atau status transaksi. Klik detail untuk melihat catatan kondisi, feeding, asal, dan garansi.</p>
        </div>
      </div>

      <div className="filter-toolbar">
        <div className="filter-group" aria-label="Filter kategori hewan">
          {categories.map((category) => (
            <button
              key={category}
              className={category === activeCategory ? "filter-btn active" : "filter-btn"}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        <div className="filter-group" aria-label="Filter status transaksi">
          {statusOptions.map((status) => (
            <button
              key={status}
              className={status === activeStatus ? "filter-btn active" : "filter-btn"}
              onClick={() => setActiveStatus(status)}
              type="button"
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">Dokumentasi tidak ditemukan. Coba nama hewan, morph, atau status lain.</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <span className="card-badge">{product.badge}</span>
              <div className="product-media">
                <img className="product-thumb" src={product.image} alt={product.name} loading="lazy" />
              </div>
              <div className="product-info">
                <span className="product-cat">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-size">{product.species}</p>
                <p className="price">{formatIDR(product.price)} <small>/ ekor</small></p>
                <div className="spec-pills">
                  <span>{product.morph}</span>
                  <span>{product.size}</span>
                  <span>{product.status}</span>
                </div>
              </div>
              <div className="product-actions">
                <button type="button" className="btn btn-ghost" onClick={() => onSelectProduct(product)}>
                  Detail
                </button>
                <button type="button" className="btn btn-primary" onClick={() => onConsultProduct(product)}>
                  Tanya Hewan
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
