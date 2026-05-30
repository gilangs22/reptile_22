import { useMemo, useState } from "react";
import { uploadAnimalPhoto } from "../services/catalogService";

const emptyForm = {
  name: "",
  species: "",
  category: "Retic & Python",
  morph: "",
  size: "",
  sex: "Unknown",
  feed: "",
  temperament: "",
  condition: "",
  origin: "",
  guarantee: "Garansi sehat 24 jam setelah diterima",
  image: "",
  price: "",
  status: "Ready",
  badge: "New",
  note: ""
};

function Field({ label, children }) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function AdminPanel({
  products,
  addProduct,
  editProduct,
  removeProduct,
  resetProducts,
  categories,
  statusOptions,
  catalogStatus,
  isSupabaseConfigured
}) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [adminMessage, setAdminMessage] = useState("");
  const editableStatuses = statusOptions.filter((status) => status !== "Semua Status");
  const editableCategories = categories.filter((category) => category !== "Semua");

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => b.id - a.id),
    [products]
  );

  const updateForm = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm({
      ...emptyForm,
      ...product,
      price: String(product.price)
    });
  };

  const clearForm = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setAdminMessage("");

    const payload = {
      ...form,
      price: Number(form.price) || 0,
      image: form.image || "/images/product-placeholder.svg"
    };

    try {
      if (editingId) {
        await editProduct(editingId, payload);
        setAdminMessage("Data berhasil diupdate.");
      } else {
        await addProduct(payload);
        setAdminMessage("Data berhasil ditambahkan.");
      }
      clearForm();
    } catch (error) {
      setAdminMessage(`Gagal menyimpan: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    setAdminMessage("");
    try {
      await removeProduct(id);
      if (editingId === id) clearForm();
      setAdminMessage("Data berhasil dihapus.");
    } catch (error) {
      setAdminMessage(`Gagal menghapus: ${error.message}`);
    }
  };

  const handleResetProducts = () => {
    if (isSupabaseConfigured) {
      setAdminMessage("Reset data hanya tersedia untuk mode lokal. Di Supabase, hapus/edit data langsung dari list.");
      return;
    }
    resetProducts();
    clearForm();
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!isSupabaseConfigured) {
      setAdminMessage("Upload file butuh Supabase aktif. Isi env VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY dulu.");
      return;
    }

    setIsUploading(true);
    setAdminMessage("");
    try {
      const publicUrl = await uploadAnimalPhoto(file);
      updateForm("image", publicUrl);
      setAdminMessage("Foto berhasil diupload ke Supabase.");
    } catch (error) {
      setAdminMessage(`Upload gagal: ${error.message}`);
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return (
    <section className="section admin-section">
      <div className="section-top">
        <div>
          <span className="section-kicker">Admin Katalog</span>
          <h2>Tambah dan Edit Dokumentasi</h2>
          <p>{catalogStatus}. Upload foto aktif jika env Supabase sudah diisi dan bucket animal-photos tersedia.</p>
        </div>
      </div>

      <div className="admin-layout">
        <form className="admin-form" onSubmit={saveProduct}>
          <div className="admin-form-head">
            <h3>{editingId ? "Edit Hewan" : "Tambah Hewan"}</h3>
            {editingId && (
              <button className="btn btn-ghost" type="button" onClick={clearForm}>
                Batal
              </button>
            )}
          </div>

          <div className="admin-form-grid">
            <Field label="Nama hewan">
              <input value={form.name} onChange={(event) => updateForm("name", event.target.value)} required />
            </Field>
            <Field label="Spesies">
              <input value={form.species} onChange={(event) => updateForm("species", event.target.value)} required />
            </Field>
            <Field label="Kategori">
              <select value={form.category} onChange={(event) => updateForm("category", event.target.value)}>
                {editableCategories.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(event) => updateForm("status", event.target.value)}>
                {editableStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </Field>
            <Field label="Morph">
              <input value={form.morph} onChange={(event) => updateForm("morph", event.target.value)} />
            </Field>
            <Field label="Size">
              <input value={form.size} onChange={(event) => updateForm("size", event.target.value)} />
            </Field>
            <Field label="Sex">
              <input value={form.sex} onChange={(event) => updateForm("sex", event.target.value)} />
            </Field>
            <Field label="Harga">
              <input type="number" min="0" value={form.price} onChange={(event) => updateForm("price", event.target.value)} />
            </Field>
            <Field label="Feeding">
              <input value={form.feed} onChange={(event) => updateForm("feed", event.target.value)} />
            </Field>
            <Field label="Asal">
              <input value={form.origin} onChange={(event) => updateForm("origin", event.target.value)} />
            </Field>
            <Field label="Badge">
              <input value={form.badge} onChange={(event) => updateForm("badge", event.target.value)} />
            </Field>
            <Field label="Path / URL gambar">
              <input value={form.image} onChange={(event) => updateForm("image", event.target.value)} placeholder="/images/iguana.jpg" />
            </Field>
            <Field label="Upload foto ke Supabase">
              <input type="file" accept="image/*" onChange={handlePhotoUpload} disabled={!isSupabaseConfigured || isUploading} />
            </Field>
          </div>

          <Field label="Temperamen">
            <textarea value={form.temperament} onChange={(event) => updateForm("temperament", event.target.value)} rows="3" />
          </Field>
          <Field label="Kondisi">
            <textarea value={form.condition} onChange={(event) => updateForm("condition", event.target.value)} rows="3" />
          </Field>
          <Field label="Garansi">
            <textarea value={form.guarantee} onChange={(event) => updateForm("guarantee", event.target.value)} rows="2" />
          </Field>
          <Field label="Catatan">
            <textarea value={form.note} onChange={(event) => updateForm("note", event.target.value)} rows="4" />
          </Field>

          <div className="admin-preview">
            <img src={form.image || "/images/product-placeholder.svg"} alt="Preview gambar" />
            <div>
              <b>Preview gambar</b>
              <span>{isUploading ? "Mengupload foto..." : "Gunakan upload Supabase, URL gambar online, atau path dari public/images."}</span>
            </div>
          </div>

          {adminMessage && <p className="admin-message">{adminMessage}</p>}

          <button className="btn btn-primary full" type="submit" disabled={isSaving || isUploading}>
            {isSaving ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah ke Katalog"}
          </button>
        </form>

        <div className="admin-list">
          <div className="admin-list-head">
            <h3>Data Katalog</h3>
            <button className="btn btn-ghost" type="button" onClick={handleResetProducts}>
              {isSupabaseConfigured ? "Reset Lokal Nonaktif" : "Reset Data"}
            </button>
          </div>
          <div className="admin-items">
            {sortedProducts.map((product) => (
              <article className="admin-item" key={product.id}>
                <img src={product.image} alt={product.name} />
                <div>
                  <b>{product.name}</b>
                  <span>{product.category} · {product.status}</span>
                </div>
                <div className="admin-item-actions">
                  <button type="button" onClick={() => startEdit(product)}>Edit</button>
                  <button type="button" className="danger" onClick={() => deleteProduct(product.id)}>Hapus</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
