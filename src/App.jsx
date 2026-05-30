import { useEffect, useMemo, useState } from "react";
import AdminPanel from "./components/AdminPanel";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import { ContactSection, EscrowSection, PromoSection, ServicesSection } from "./components/MarketingSections";
import ProductModal from "./components/ProductModal";
import ProductSection from "./components/ProductSection";
import { animalProducts, categories, escrowDocument, promos, services, statusOptions, whatsappNumber } from "./constants/storeData";
import { isSupabaseConfigured, supabase } from "./lib/supabaseClient";
import { createProduct, deleteProduct, fetchProducts, updateProduct } from "./services/catalogService";
import { formatIDR } from "./utils/format";

export default function App() {
  const isAdminRoute = window.location.pathname.startsWith("/admin");
  const [theme, setTheme] = useState(() => localStorage.getItem("reptile-catalog-theme") || "night");
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("reptile-catalog-products");
    return saved ? JSON.parse(saved) : animalProducts;
  });
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeStatus, setActiveStatus] = useState("Semua Status");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [catalogStatus, setCatalogStatus] = useState(isSupabaseConfigured ? "Menghubungkan Supabase..." : "Mode lokal");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("reptile-catalog-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("reptile-catalog-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let ignore = false;

    const loadProducts = async () => {
      try {
        const data = await fetchProducts();
        if (ignore) return;
        setProducts(data.length ? data : animalProducts);
        setCatalogStatus("Terhubung ke Supabase");
      } catch (error) {
        if (ignore) return;
        setCatalogStatus(`Supabase error: ${error.message}`);
      }
    };

    loadProducts();

    return () => {
      ignore = true;
    };
  }, []);

  const addProduct = async (product) => {
    if (!isSupabaseConfigured) {
      const nextId = products.length ? Math.max(...products.map((item) => Number(item.id))) + 1 : 1;
      const created = { ...product, id: nextId };
      setProducts((prev) => [created, ...prev]);
      return created;
    }

    const created = await createProduct(product);
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const editProduct = async (id, product) => {
    if (!isSupabaseConfigured) {
      const updated = { ...product, id };
      setProducts((prev) => prev.map((item) => (item.id === id ? updated : item)));
      return updated;
    }

    const updated = await updateProduct(id, product);
    setProducts((prev) => prev.map((item) => (item.id === id ? updated : item)));
    return updated;
  };

  const removeProduct = async (id) => {
    if (isSupabaseConfigured) {
      await deleteProduct(id);
    }
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const resetProducts = () => {
    setProducts(animalProducts);
  };

  const visibleProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return products.filter((product) => {
      const passCategory = activeCategory === "Semua" || product.category === activeCategory;
      const passStatus = activeStatus === "Semua Status" || product.status === activeStatus;
      const searchable = [
        product.name,
        product.species,
        product.morph,
        product.category,
        product.size,
        product.status,
        product.temperament,
        product.feed
      ].join(" ").toLowerCase();
      const passSearch = !keyword || searchable.includes(keyword);

      return passCategory && passStatus && passSearch;
    });
  }, [activeCategory, activeStatus, products, search]);

  const openWhatsApp = (product) => {
    const message = product
      ? `Halo, saya mau tanya dokumentasi ${product.name} (${product.status}). Bisa minta info kondisi, video terbaru, dan opsi rekber?`
      : "Halo, saya mau tanya katalog reptil dan opsi transaksi aman via rekber.";
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  if (isAdminRoute) {
    return (
      <div className="site-shell admin-shell">
        <AdminGate>
          <div className="admin-dashboard-head">
            <a className="nav-logo" href="/">
              <span className="logo-mark">RT</span>
              <span>Reptile Trade</span>
            </a>
            <a className="btn btn-ghost" href="/">
              Lihat Katalog
            </a>
          </div>
          <AdminPanel
            products={products}
            addProduct={addProduct}
            editProduct={editProduct}
            removeProduct={removeProduct}
            resetProducts={resetProducts}
            baseProducts={animalProducts}
            categories={categories}
            statusOptions={statusOptions}
            catalogStatus={catalogStatus}
            isSupabaseConfigured={isSupabaseConfigured}
          />
        </AdminGate>
      </div>
    );
  }

  return (
    <div className="site-shell">
      <Header theme={theme} setTheme={setTheme} />

      <main>
        <HeroSection
          search={search}
          setSearch={setSearch}
          visibleCount={visibleProducts.length}
          totalCount={products.length}
          onConsult={() => openWhatsApp(null)}
        />

        <ProductSection
          categories={categories}
          statusOptions={statusOptions}
          activeCategory={activeCategory}
          activeStatus={activeStatus}
          setActiveCategory={setActiveCategory}
          setActiveStatus={setActiveStatus}
          products={visibleProducts}
          onSelectProduct={setSelectedProduct}
          onConsultProduct={openWhatsApp}
          formatIDR={formatIDR}
        />

        <ServicesSection services={services} />
        <EscrowSection document={escrowDocument} />
        <PromoSection promos={promos} />
        <ContactSection onConsult={() => openWhatsApp(null)} />
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Reptile Trade Archive. Katalog dokumentasi jual beli reptil dan transaksi aman.</p>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onConsultProduct={openWhatsApp}
        formatIDR={formatIDR}
      />
    </div>
  );
}

function AdminGate({ children }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAllowed, setIsAllowed] = useState(() => {
    if (!isSupabaseConfigured) return sessionStorage.getItem("reptile-admin") === "open";
    return false;
  });
  const [error, setError] = useState("");
  const [isChecking, setIsChecking] = useState(isSupabaseConfigured);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let ignore = false;

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (ignore) return;
      setIsAllowed(Boolean(data.session));
      setIsChecking(false);
    };

    checkSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAllowed(Boolean(session));
    });

    return () => {
      ignore = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  const submitPassword = async (event) => {
    event.preventDefault();

    if (isSupabaseConfigured) {
      setIsLoggingIn(true);
      setError("");
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      setIsLoggingIn(false);

      if (loginError) {
        setError(loginError.message);
      }
      return;
    }

    if (password === "admin123") {
      sessionStorage.setItem("reptile-admin", "open");
      setIsAllowed(true);
      setError("");
      return;
    }
    setError("Password salah.");
  };

  if (isChecking) {
    return (
      <main className="admin-login">
        <div className="admin-login-card">
          <span className="section-kicker">Admin Area</span>
          <h1>Memeriksa Login</h1>
          <p>Menyiapkan sesi admin Supabase.</p>
        </div>
      </main>
    );
  }

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    } else {
      sessionStorage.removeItem("reptile-admin");
      setIsAllowed(false);
    }
  };

  if (isAllowed) {
    return (
      <>
        <div className="admin-session-bar">
          <span>{isSupabaseConfigured ? "Login Supabase aktif" : "Mode admin lokal aktif"}</span>
          <button type="button" onClick={logout}>Logout</button>
        </div>
        {children}
      </>
    );
  }

  return (
    <main className="admin-login">
      <form className="admin-login-card" onSubmit={submitPassword}>
        <span className="section-kicker">Admin Area</span>
        <h1>Login Dashboard</h1>
        <p>{isSupabaseConfigured ? "Masuk dengan user Supabase Auth yang kamu buat di dashboard Supabase." : "Mode lokal. Gunakan password fallback admin123."}</p>
        {isSupabaseConfigured && (
          <label className="admin-field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@email.com"
              autoFocus
            />
          </label>
        )}
        <label className="admin-field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Masukkan password admin"
            autoFocus={!isSupabaseConfigured}
          />
        </label>
        {error && <p className="admin-error">{error}</p>}
        <button className="btn btn-primary full" type="submit" disabled={isLoggingIn}>
          {isLoggingIn ? "Masuk..." : "Masuk Admin"}
        </button>
        <a className="admin-back" href="/">Kembali ke katalog</a>
      </form>
    </main>
  );
}
