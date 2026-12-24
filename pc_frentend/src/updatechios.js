import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./upt.css";

const API = "http://127.0.0.1:8000";
const PAGE_SIZE = 8;

const CATEGORIES = [
    { key: "pcfix", title: "PC Fixe", icon: "🖥️", route: "updatepc" },
    { key: "pcpottable", title: "PC Portable", icon: "💻", route: "updateportable" },
    { key: "ecran", title: "Écran", icon: "🖥️", route: "updateecran" },
    { key: "clavier", title: "Clavier", icon: "⌨️", route: "updateclavier" },
    { key: "souris", title: "Souris", icon: "🖱️", route: "updatesouris" },
    { key: "accesiore", title: "Accessoires", icon: "🎧", route: "updateaccessoire" }
];

const ENDPOINTS = [
    { key: "pcfix", url: `${API}/api/homme` },
    { key: "pcpottable", url: `${API}/api/addpcpo` },
    { key: "souris", url: `${API}/api/souri` },
    { key: "clavier", url: `${API}/api/add` },
    { key: "ecran", url: `${API}/api/ecran` },
    { key: "accesiore", url: `${API}/api/af` }
];

const EMPTY_DATA = {
    pcfix: [],
    pcpottable: [],
    ecran: [],
    clavier: [],
    souris: [],
    accesiore: []
};

function getArray(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
}

function getImageUrl(value) {
    if (!value || typeof value !== "string") return "";

    const image = value.trim();
    if (/^(https?:|data:)/i.test(image)) return image;

    const cleanPath = image
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^public\//, "")
        .replace(/^storage\//, "");

    return `${API}/storage/${cleanPath}`;
}

function getProductImage(product) {
    const imageEntry = Object.entries(product || {}).find(([key, value]) =>
        ["image", "imag", "photo", "picture"].includes(key.toLowerCase()) &&
        typeof value === "string" &&
        value.trim()
    );

    return imageEntry ? getImageUrl(imageEntry[1]) : "";
}

function getProductName(product) {
    return (
        product?.title ||
        product?.nom ||
        product?.titre ||
        product?.name ||
        product?.model ||
        product?.marque ||
        `Produit #${product?.id ?? ""}`
    );
}

function getPrice(product) {
    const priceEntry = Object.entries(product || {}).find(([key, value]) =>
        ["prix", "price", "prise"].includes(key.toLowerCase()) &&
        value !== null &&
        value !== undefined &&
        value !== ""
    );

    if (!priceEntry) return null;
    const numeric = Number(String(priceEntry[1]).replace(",", ".").replace(/[^\d.-]/g, ""));
    return Number.isFinite(numeric) ? numeric : null;
}

export default function Upt() {
    const navigate = useNavigate();

    const [data, setData] = useState(EMPTY_DATA);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [apiWarnings, setApiWarnings] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [sortOrder, setSortOrder] = useState("default");
    const [page, setPage] = useState(1);
    const [darkMode, setDarkMode] = useState(() => {
        try {
            return localStorage.getItem("upt_theme") === "dark";
        } catch {
            return false;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem("upt_theme", darkMode ? "dark" : "light");
        } catch {
            // Le thème reste fonctionnel même si le stockage est indisponible.
        }
    }, [darkMode]);

    useEffect(() => {
        let active = true;

        async function fetchProducts() {
            setLoading(true);
            setError("");
            const warnings = [];

            const responses = await Promise.allSettled(
                ENDPOINTS.map(async ({ key, url }) => {
                    const response = await fetch(url);
                    if (!response.ok) {
                        throw new Error(`HTTP ${response.status}`);
                    }
                    const payload = await response.json();
                    return { key, products: getArray(payload) };
                })
            );

            const nextData = { ...EMPTY_DATA };

            responses.forEach((result, index) => {
                if (result.status === "fulfilled") {
                    nextData[result.value.key] = result.value.products;
                } else {
                    const endpoint = ENDPOINTS[index];
                    warnings.push(`${endpoint.key}: ${result.reason?.message || "Erreur de chargement"}`);
                    console.error(`Erreur API ${endpoint.url}`, result.reason);
                }
            });

            if (!active) return;

            setData(nextData);
            setApiWarnings(warnings);

            if (warnings.length === ENDPOINTS.length) {
                setError("Impossible de charger les produits. Vérifiez que Laravel fonctionne et que les routes API sont correctes.");
            }

            setLoading(false);
        }

        fetchProducts().catch((err) => {
            if (!active) return;
            setError(err.message || "Une erreur est survenue.");
            setLoading(false);
        });

        return () => {
            active = false;
        };
    }, []);

    const categoryCounts = useMemo(() => {
        return CATEGORIES.reduce((counts, category) => {
            counts[category.key] = data[category.key]?.length || 0;
            return counts;
        }, {});
    }, [data]);

    const totalProducts = Object.values(data).reduce(
        (total, products) => total + products.length,
        0
    );

    const filteredProducts = useMemo(() => {
        const term = search.trim().toLocaleLowerCase("fr");

        let products = CATEGORIES.flatMap((category) =>
            (data[category.key] || []).map((product) => ({
                ...product,
                __category: category
            }))
        );

        if (selectedCategory !== "all") {
            products = products.filter(
                (product) => product.__category.key === selectedCategory
            );
        }

        if (term) {
            products = products.filter((product) => {
                const searchableValues = Object.entries(product)
                    .filter(([key]) => !key.startsWith("__") &&
                        !["image", "imag", "photo", "picture"].includes(key.toLowerCase()))
                    .map(([, value]) => typeof value === "object"
                        ? JSON.stringify(value)
                        : String(value ?? "")
                    );

                searchableValues.push(product.__category.title);
                return searchableValues.join(" ").toLocaleLowerCase("fr").includes(term);
            });
        }

        if (sortOrder === "name-asc") {
            products.sort((a, b) =>
                getProductName(a).localeCompare(getProductName(b), "fr", { sensitivity: "base" })
            );
        } else if (sortOrder === "name-desc") {
            products.sort((a, b) =>
                getProductName(b).localeCompare(getProductName(a), "fr", { sensitivity: "base" })
            );
        } else if (sortOrder === "price-asc") {
            products.sort((a, b) => (getPrice(a) ?? Infinity) - (getPrice(b) ?? Infinity));
        } else if (sortOrder === "price-desc") {
            products.sort((a, b) => (getPrice(b) ?? -Infinity) - (getPrice(a) ?? -Infinity));
        }

        return products;
    }, [data, search, selectedCategory, sortOrder]);

    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
    const currentPage = Math.min(page, totalPages);
    const visibleProducts = filteredProducts.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    useEffect(() => {
        setPage(1);
    }, [search, selectedCategory, sortOrder]);

    const selectedCategoryInfo = CATEGORIES.find(
        (category) => category.key === selectedCategory
    );

    function resetFilters() {
        setSearch("");
        setSelectedCategory("all");
        setSortOrder("default");
        setPage(1);
    }

    function renderProductInfo(product) {
        return Object.entries(product)
            .filter(([key, value]) =>
                !key.startsWith("__") &&
                !["image", "imag", "photo", "picture"].includes(key.toLowerCase()) &&
                value !== null &&
                value !== undefined &&
                value !== ""
            )
            .slice(0, 7)
            .map(([key, value]) => (
                <p className="upt-info" key={key}>
                    <span>{key.replaceAll("_", " ")}</span>
                    <strong>
                        {typeof value === "object" ? JSON.stringify(value) : String(value)}
                    </strong>
                </p>
            ));
    }

    function renderProduct(product, index) {
        const category = product.__category;
        const imageUrl = getProductImage(product);
        const price = getPrice(product);

        return (
            <article className="upt-product" key={`${category.key}-${product.id ?? index}`}>
                <div className="upt-product-top">
                    <span className="upt-product-id">ID #{product.id ?? "—"}</span>
                    <span className="upt-status">Disponible</span>
                </div>

                <div className="upt-image-block">
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={getProductName(product)}
                            loading="lazy"
                            onError={(event) => {
                                event.currentTarget.style.display = "none";
                                event.currentTarget.parentElement.classList.add("has-no-image");
                            }}
                        />
                    ) : (
                        <div className="upt-no-image">
                            <span>📦</span>
                            Image non disponible
                        </div>
                    )}
                </div>

                <div className="upt-product-heading">
                    <span className="upt-product-category">{category.icon} {category.title}</span>
                    <h3>{getProductName(product)}</h3>
                    {price !== null && (
                        <strong className="upt-product-price">
                            {price.toLocaleString("fr-FR")} DH
                        </strong>
                    )}
                </div>

                <div className="upt-product-content">
                    {renderProductInfo(product)}
                </div>

                <div className="upt-product-footer">
                    <button
                        type="button"
                        className="upt-edit-btn"
                        onClick={() => navigate(`/${category.route}/${product.id}`)}
                        disabled={!product.id}
                    >
                        <span>✎</span>
                        Modifier le produit
                        <span className="upt-arrow">→</span>
                    </button>
                </div>
            </article>
        );
    }

    if (loading) {
        return (
            <div className="upt-loading">
                <div className="upt-spinner" />
                <h2>Chargement des produits...</h2>
                <p>PC MARKET prépare votre espace de gestion.</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="upt-error">
                <h2>Une erreur est survenue</h2>
                <p>{error}</p>
                <button className="upt-edit-btn upt-retry-btn" onClick={() => window.location.reload()}>
                    Réessayer
                </button>
            </div>
        );
    }

    return (
        <main className={`upt-page ${darkMode ? "upt-dark" : ""}`}>
            <div className="upt-shell">
                <aside className="upt-sidebar">
                    <div className="upt-logo">
                        <span>PC</span>
                        <strong>MARKET</strong>
                    </div>

                    <div className="upt-side-content">
                        <span className="upt-side-label">ADMINISTRATION</span>
                        <h1>Manage your products.</h1>
                        <p>Gérez facilement tous vos produits depuis un seul espace.</p>
                        <ul>
                            <li>Gestion de toutes les catégories</li>
                            <li>Modification rapide des produits</li>
                            <li>Recherche et filtres intelligents</li>
                            <li>Interface adaptée au mobile</li>
                        </ul>
                    </div>

                    <div className="upt-sidebar-footer">
                        <span className="upt-online-dot" />
                        PC MARKET ADMIN
                    </div>
                </aside>

                <div className="upt-main">
                    <header className="upt-topbar">
                        <span className="upt-breadcrumb">Dashboard / Products</span>
                        <div className="upt-topbar-actions">
                            <button
                                type="button"
                                className="upt-theme-btn"
                                onClick={() => setDarkMode((current) => !current)}
                                aria-label="Changer le thème"
                                title="Changer le thème"
                            >
                                {darkMode ? "☀️ Mode clair" : "🌙 Mode sombre"}
                            </button>
                            <button type="button" className="upt-back-btn" onClick={() => navigate(-1)}>
                                ← Retour
                            </button>
                        </div>
                    </header>

                    <div className="upt-heading">
                        <span className="upt-tag">PRODUCT MANAGEMENT</span>
                        <h2>Gestion des produits</h2>
                        <p>Consultez, recherchez, filtrez et modifiez vos produits PC MARKET.</p>
                    </div>

                    <section className="upt-stats">
                        <div className="upt-stat-card">
                            <div className="upt-stat-icon">📦</div>
                            <div><span>Total produits</span><h3>{totalProducts}</h3></div>
                        </div>
                        <div className="upt-stat-card">
                            <div className="upt-stat-icon">🗂️</div>
                            <div><span>Catégories</span><h3>{CATEGORIES.length}</h3></div>
                        </div>
                        <div className="upt-stat-card">
                            <div className="upt-stat-icon">🔍</div>
                            <div><span>Résultats affichés</span><h3>{filteredProducts.length}</h3></div>
                        </div>
                    </section>

                    {apiWarnings.length > 0 && (
                        <div className="upt-api-warning" role="status">
                            <strong>Attention :</strong> certaines catégories n'ont pas pu être chargées.
                            <span>{apiWarnings.join(" • ")}</span>
                        </div>
                    )}

                    <section className="upt-controls">
                        <div className="upt-search-section">
                            <div className="upt-search">
                                <span aria-hidden="true">⌕</span>
                                <input
                                    type="search"
                                    placeholder="Rechercher par nom, marque, CPU, GPU, ID..."
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    aria-label="Rechercher des produits"
                                />
                                {search && (
                                    <button type="button" onClick={() => setSearch("")} aria-label="Effacer la recherche">
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="upt-filter-heading">
                            <div>
                                <h3>Filtrer par catégorie</h3>
                                <p>Choisissez le type de produit à afficher.</p>
                            </div>
                            <button type="button" className="upt-reset-btn" onClick={resetFilters}>
                                Réinitialiser
                            </button>
                        </div>

                        <div className="upt-category-filters" role="group" aria-label="Filtrer par catégorie">
                            <button
                                type="button"
                                className={`upt-filter-chip ${selectedCategory === "all" ? "active" : ""}`}
                                onClick={() => setSelectedCategory("all")}
                            >
                                Tous <span>{totalProducts}</span>
                            </button>
                            {CATEGORIES.map((category) => (
                                <button
                                    type="button"
                                    key={category.key}
                                    className={`upt-filter-chip ${selectedCategory === category.key ? "active" : ""}`}
                                    onClick={() => setSelectedCategory(category.key)}
                                >
                                    {category.icon} {category.title}
                                    <span>{categoryCounts[category.key]}</span>
                                </button>
                            ))}
                        </div>

                        <div className="upt-toolbar">
                            <p>
                                {selectedCategoryInfo
                                    ? `${selectedCategoryInfo.icon} ${selectedCategoryInfo.title}`
                                    : "Tous les produits"}
                                <span> · {filteredProducts.length} résultat(s)</span>
                            </p>
                            <label className="upt-sort">
                                <span>Trier par</span>
                                <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                                    <option value="default">Ordre par défaut</option>
                                    <option value="name-asc">Nom : A à Z</option>
                                    <option value="name-desc">Nom : Z à A</option>
                                    <option value="price-asc">Prix : croissant</option>
                                    <option value="price-desc">Prix : décroissant</option>
                                </select>
                            </label>
                        </div>
                    </section>

                    {visibleProducts.length === 0 ? (
                        <div className="upt-empty upt-empty-main">
                            <span>🔎</span>
                            <h3>Aucun produit trouvé</h3>
                            <p>Essayez une autre recherche ou choisissez une autre catégorie.</p>
                            <button type="button" className="upt-reset-btn" onClick={resetFilters}>
                                Afficher tous les produits
                            </button>
                        </div>
                    ) : (
                        <section className="upt-products" aria-label="Liste des produits">
                            {visibleProducts.map(renderProduct)}
                        </section>
                    )}

                    {filteredProducts.length > PAGE_SIZE && (
                        <nav className="upt-pagination" aria-label="Pagination des produits">
                            <button
                                type="button"
                                onClick={() => setPage((current) => Math.max(1, current - 1))}
                                disabled={currentPage === 1}
                            >
                                ← Précédent
                            </button>
                            <div className="upt-page-numbers">
                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                                    <button
                                        type="button"
                                        key={number}
                                        className={currentPage === number ? "active" : ""}
                                        onClick={() => setPage(number)}
                                        aria-current={currentPage === number ? "page" : undefined}
                                    >
                                        {number}
                                    </button>
                                ))}
                            </div>
                            <button
                                type="button"
                                onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                                disabled={currentPage === totalPages}
                            >
                                Suivant →
                            </button>
                        </nav>
                    )}

                    <footer className="upt-footer">
                        © 2026 PC MARKET — Product Management System
                    </footer>
                </div>
            </div>
        </main>
    );
}
