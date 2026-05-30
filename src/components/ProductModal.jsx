function SpecRow({ label, value }) {
  return (
    <div className="spec-row">
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

export default function ProductModal({ product, onClose, onConsultProduct, formatIDR }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Tutup modal">
          x
        </button>

        <div className="modal-grid">
          <div className="modal-media">
            <img src={product.image} alt={product.name} loading="lazy" />
          </div>

          <div className="modal-info">
            <span className="card-badge modal-badge">{product.badge}</span>
            <h2>{product.name}</h2>
            <p className="modal-subtitle">{product.temperament}</p>
            <p className="modal-price">{formatIDR(product.price)} <small>/ ekor</small></p>

            <div className="spec-columns">
              <div>
                <h4>Detail Hewan</h4>
                <SpecRow label="Spesies" value={product.species} />
                <SpecRow label="Morph" value={product.morph} />
                <SpecRow label="Size" value={product.size} />
                <SpecRow label="Sex" value={product.sex} />
                <SpecRow label="Feeding" value={product.feed} />
                <SpecRow label="Asal" value={product.origin} />
              </div>
              <div>
                <h4>Transaksi</h4>
                <SpecRow label="Kategori" value={product.category} />
                <SpecRow label="Status" value={product.status} />
                <SpecRow label="Kondisi" value={product.condition} />
                <SpecRow label="Garansi" value={product.guarantee} />
                <SpecRow label="Rekber" value="Bisa untuk luar area" />
                <SpecRow label="Dokumentasi" value="Arsip WA tersedia" />
              </div>
            </div>

            <div className="note-box">
              <b>Catatan:</b> {product.note}
            </div>

            <button className="btn btn-primary full" type="button" onClick={() => onConsultProduct(product)}>
              Tanya Detail dan Rekber
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
