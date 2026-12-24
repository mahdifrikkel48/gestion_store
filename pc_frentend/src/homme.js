
import { useEffect, useMemo, useRef, useState } from "react";
import "./Afficher.css";

/* =====================================================
   CONFIGURATION
===================================================== */

const API = "http://127.0.0.1:8000";
const WHATSAPP_NUMBER = "212711618798";

const CITIES = [
    "Casablanca", "Rabat", "Marrakech", "Fès", "Tanger",
    "Agadir", "Oujda", "Meknès", "Tétouan", "Kénitra",
    "Salé", "Nador", "Autre",
];

const CATEGORIES = [
    { name: "PC fixe", key: "fixe" },
    { name: "PC portable", key: "portable" },
    { name: "Écran", key: "ecran" },
    { name: "Souris", key: "souris" },
    { name: "Clavier", key: "clavier" },
    { name: "Accessoire", key: "accessoire" },
];

const catKey = (name) =>
    CATEGORIES.find((c) => c.name === name)?.key || "fixe";

const PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='#ece6d8'/><text x='50%' y='50%' fill='#9b9482' font-family='Arial' font-size='20' text-anchor='middle'>Pas d'image</text></svg>`
    );

const fmt = (n) =>
    new Intl.NumberFormat("fr-FR").format(n);

const isGamer = (pc) =>
    /rtx|gtx|radeon|rx\s?\d/i.test(pc.gpu || "");

/* =====================================================
   ICONS
===================================================== */

const svgProps = {
    viewBox: "0 0 24 24",
    width: 20,
    height: 20,
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
};

const IconCart = () => (
    <svg {...svgProps} fill="none" stroke="currentColor">
        <path d="M3 4h2.2l2.3 11h10.3l2-8H6.4" />
        <circle cx="9" cy="19.5" r="1.3" />
        <circle cx="17" cy="19.5" r="1.3" />
    </svg>
);

const IconMoon = () => (
    <svg {...svgProps} fill="none" stroke="currentColor">
        <path d="M20.5 13.5A8.5 8.5 0 1 1 10.5 3.5a6.5 6.5 0 0 0 10 10z" />
    </svg>
);

const IconSun = () => (
    <svg {...svgProps} fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
);

const IconHeart = () => (
    <svg {...svgProps} stroke="currentColor">
        <path d="M12 20.5S3.5 15.4 3.5 9.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 2.7c0 6.1-8.5 11.2-8.5 11.2z" />
    </svg>
);

/* =====================================================
   IMAGES
===================================================== */

const isTemporaryImagePath = (value) => {
    const path = String(value ?? "").trim().replace(/\\/g, "/");
    return /^\/?tmp\//i.test(path) || /^\/?var\/tmp\//i.test(path);
};

const rawImage = (p) => {
    const fields = [
        p?.image_url,
        p?.image,
        p?.img,
        p?.photo,
        p?.images,
    ];

    for (let img of fields) {
        if (
            img === null ||
            img === undefined ||
            String(img).trim() === ""
        ) continue;

        if (Array.isArray(img)) img = img[0] || "";

        if (typeof img === "string" && img.trim().startsWith("[")) {
            try {
                const parsed = JSON.parse(img);
                img = Array.isArray(parsed) ? parsed[0] || "" : img;
            } catch {
                // Garder la valeur originale
            }
        }

        if (img && typeof img === "object") {
            img = img.url || img.path || "";
        }

        const value = String(img || "").trim();

        if (!value || isTemporaryImagePath(value)) continue;

        return value;
    }

    return "";
};

const imageCandidates = (p) => {
    const raw = rawImage(p);

    if (!raw) return [];

    if (/^(https?:)?\/\//i.test(raw) || raw.startsWith("data:")) {
        return [raw];
    }

    let clean = raw.replace(/\\/g, "/").trim();

    const storageIndex = clean.indexOf("/storage/");

    if (storageIndex !== -1) {
        clean = clean.slice(storageIndex + "/storage/".length);
    } else {
        clean = clean
            .replace(/^\/+/, "")
            .replace(/^public\//i, "")
            .replace(/^storage\//i, "");
    }

    if (isTemporaryImagePath(clean)) return [];

    const candidates = [`${API}/storage/${clean}`];

    if (p?.category === "PC portable" && !clean.includes("/")) {
        candidates.push(`${API}/storage/pcportable/${clean}`);
    }

    if (p?.category === "Écran" && !clean.includes("/")) {
        candidates.push(`${API}/storage/ecran/${clean}`);
    }

    if (p?.category === "Souris" && !clean.includes("/")) {
        candidates.push(`${API}/storage/souri/${clean}`);
    }

    if (p?.category === "Clavier" && !clean.includes("/")) {
        candidates.push(`${API}/storage/clavier/${clean}`);
    }

    if (p?.category === "Accessoire" && !clean.includes("/")) {
        candidates.push(`${API}/storage/accessoire/${clean}`);
        candidates.push(`${API}/storage/accesiore/${clean}`);
    }

    return [...new Set(candidates)];
};

function ProductImg({ product, alt = "", ...rest }) {
    const candidates = useMemo(
        () => imageCandidates(product),
        [product]
    );

    const key = candidates.join("|");
    const [candidateIndex, setCandidateIndex] = useState(0);

    useEffect(() => {
        setCandidateIndex(0);
    }, [key]);

    const failedAll =
        candidates.length === 0 ||
        candidateIndex >= candidates.length;

    const src = failedAll
        ? PLACEHOLDER
        : candidates[candidateIndex];

    return (
        <img
            src={src}
            alt={alt}
            onError={() => {
                if (candidateIndex < candidates.length) {
                    console.error("Échec de chargement de l'image :", {
                        produit: product?.title || product?.nom,
                        valeurLaravel: product?.image_url || product?.image,
                        urlsTestees: candidates,
                    });

                    setCandidateIndex((current) => current + 1);
                }
            }}
            {...rest}
        />
    );
}

/* =====================================================
   CARD HELPERS
===================================================== */

const formatCardNumber = (v) =>
    v.replace(/\D/g, "").slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();

const formatExpiry = (v) => {
    const d = v.replace(/\D/g, "").slice(0, 4);
    return d.length > 2
        ? `${d.slice(0, 2)}/${d.slice(2)}`
        : d;
};

const luhn = (num) => {
    const digits = num.replace(/\D/g, "");
    if (digits.length < 13) return false;

    let sum = 0;
    let alt = false;

    for (let i = digits.length - 1; i >= 0; i--) {
        let n = Number(digits[i]);

        if (alt) {
            n *= 2;
            if (n > 9) n -= 9;
        }

        sum += n;
        alt = !alt;
    }

    return sum % 10 === 0;
};

const cardBrand = (num) => {
    const d = num.replace(/\D/g, "");
    if (/^4/.test(d)) return "VISA";
    if (/^(5[1-5]|2[2-7])/.test(d)) return "MASTERCARD";
    return "CARTE";
};

/* =====================================================
   PERSISTENT STATE
===================================================== */

function usePersistentState(key, initial) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initial;
        } catch {
            return initial;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // ignore
        }
    }, [key, value]);

    return [value, setValue];
}

function Field({ label, error, children }) {
    return (
        <label className={`field ${error ? "has-error" : ""}`}>
            <span>{label}</span>
            {children}
            {error && <em>{error}</em>}
        </label>
    );
}

const Palm = ({ className }) => (
    <svg className={className} viewBox="0 0 220 420" aria-hidden="true">
        <path d="M104 420 C112 320 100 230 118 150 L126 152 C112 236 126 326 128 420 Z" />
        <path d="M122 150 C80 96 30 100 0 140 C44 118 86 128 122 150 Z" />
        <path d="M122 150 C100 84 56 52 12 62 C60 78 94 108 122 150 Z" />
        <path d="M122 150 C128 80 118 30 84 0 C98 46 104 100 122 150 Z" />
        <path d="M122 150 C150 90 190 60 220 70 C186 92 154 118 122 150 Z" />
        <path d="M122 150 C160 118 206 120 220 156 C184 140 152 142 122 150 Z" />
        <path d="M122 150 C140 190 116 214 96 226 C112 200 112 176 122 150 Z" />
    </svg>
);

const TICKER = [
    "PC gamer",
    "Écrans",
    "Claviers mécaniques",
    "Souris RGB",
    "Accessoires",
    "Livraison partout au Maroc",
    "Paiement à la livraison",
];

const FEATURES = [
    { icon: "01", title: "Livraison rapide", text: "Partout au Maroc" },
    { icon: "02", title: "Paiement flexible", text: "Carte ou à la livraison" },
    { icon: "03", title: "Garantie", text: "Produits testés et garantis" },
    { icon: "04", title: "Support réactif", text: "Réponse en quelques minutes" },
];

const EMPTY_FORM = {
    name: "",
    phone: "",
    city: "",
    address: "",
    note: "",
};

const EMPTY_CARD = {
    number: "",
    holder: "",
    exp: "",
    cvc: "",
};

/* =====================================================
   HOME
===================================================== */

export default function Home() {
    const [info, setInfo] = useState([]);
    const [status, setStatus] = useState("loading");

    const [search, setSearch] = useState("");
    const [cat, setCat] = useState("all");
    const [ram, setRam] = useState("all");
    const [sort, setSort] = useState("default");
    const [onlyFavs, setOnlyFavs] = useState(false);
    const [maxPrice, setMaxPrice] = useState(null);

    const [favs, setFavs] = usePersistentState("shop_favs", []);
    const [cart, setCart] = usePersistentState("shop_cart", {});
    const [theme, setTheme] = usePersistentState("shop_theme", "dark");

    const shopRef = useRef(null);

    const [drawer, setDrawer] = useState(false);
    const [selected, setSelected] = useState(null);
    const [toast, setToast] = useState("");
    const [bump, setBump] = useState(0);
    const [showTop, setShowTop] = useState(false);

    const [checkout, setCheckout] = useState(false);
    const [form, setForm] = useState(EMPTY_FORM);
    const [pay, setPay] = useState("cash");
    const [card, setCard] = useState(EMPTY_CARD);
    const [flipped, setFlipped] = useState(false);
    const [errors, setErrors] = useState({});
    const [sending, setSending] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [done, setDone] = useState(null);

    /* =====================================================
       LOAD PRODUCTS
    ===================================================== */

    const load = async () => {
        setStatus("loading");

        try {
            const endpoints = [
                { url: "/api/homme", name: "PC fixe" },
                { url: "/api/addpcpo", name: "PC portable" },
                { url: "/api/ecran", name: "Écran" },
                { url: "/api/souri", name: "Souris" },
                { url: "/api/add", name: "Clavier" },
                { url: "/api/af", name: "Accessoire" },
            ];

            const results = await Promise.all(
                endpoints.map(async (endpoint) => {
                    const res = await fetch(`${API}${endpoint.url}`, {
                        headers: { Accept: "application/json" },
                    });

                    if (!res.ok) {
                        throw new Error(
                            `Erreur ${endpoint.name} : HTTP ${res.status}`
                        );
                    }

                    const data = await res.json();

                    if (!Array.isArray(data)) {
                        throw new Error(
                            `Réponse invalide pour ${endpoint.name}`
                        );
                    }

                    return data;
                })
            );

            const [
                homme,
                pcportable,
                ecrans,
                sourisData,
                claviers,
                accessoiresData,
            ] = results;

            const pcFixes = homme.map((item) => ({
                ...item,
                id: `fixe-${item.id}`,
                originalId: item.id,
                category: "PC fixe",
                title: item.title || item.nom || "PC fixe",
                prise: Number(item.prise ?? item.prix) || 0,
                rom: item.rom || item.ssd || "",
                discription: item.discription || item.description || "",
                image: rawImage(item),
            }));

            const pcPortables = pcportable.map((item) => ({
                ...item,
                id: `portable-${item.id}`,
                originalId: item.id,
                category: "PC portable",
                title: item.nom || item.title || "PC portable",
                prise: Number(item.prix ?? item.prise) || 0,
                rom: item.ssd || item.rom || "",
                discription: item.discription || item.description || "",
                cpu: item.cpu || "",
                gpu: item.gpu || "",
                ram: item.ram || "",
                ecran: item.ecran || "",
                batries: item.batries || "",
                image: rawImage(item),
            }));

            const ecranProduits = ecrans.map((item) => ({
                ...item,
                id: `ecran-${item.id}`,
                originalId: item.id,
                category: "Écran",
                title: `${item.marque || "Écran"} ${item.model || ""}`.trim(),
                prise: Number(item.prix ?? item.prise) || 0,
                resolution: item.resolution || "",
                taille: item.taille || "",
                type: item.type || "",
                marque: item.marque || "",
                model: item.model || "",
                image: rawImage(item),
            }));

            const sourisProduits = sourisData.map((item) => ({
                ...item,
                id: `souris-${item.id}`,
                originalId: item.id,
                category: "Souris",
                title: item.titre || item.title || item.nom || item.name || "Souris",
                prise: Number(item.prix ?? item.prise) || 0,
                type: item.type || "",
                marque: item.marque || "",
                model: item.model || "",
                connection: item.connection || "",
                rgb: item.rgb || "",
                discription: item.discription || item.description || "",
                image: rawImage(item),
            }));

            const clavierProduits = claviers.map((item) => ({
                ...item,
                id: `clavier-${item.id}`,
                originalId: item.id,
                category: "Clavier",
                title: item.titre || item.title || item.nom || "Clavier",
                prise: Number(item.prix ?? item.prise) || 0,
                type: item.type || "",
                taille: item.taille || "",
                switche: item.switch || item.switche || "",
                rgb: item.rgb || "",
                connection: item.connection || "",
                discription: item.discription || item.description || "",
                image: rawImage(item),
            }));

            const accessoiresProduits = accessoiresData.map((item) => ({
                ...item,
                id: `accessoire-${item.id}`,
                originalId: item.id,
                category: "Accessoire",
                title: item.name || item.nom || "Accessoire",
                prise: Number(item.prix ?? item.prise) || 0,
                description: item.description || item.discription || "",
                discription: item.description || item.discription || "",
                image: rawImage(item),
            }));

            setInfo([
                ...pcFixes,
                ...pcPortables,
                ...ecranProduits,
                ...sourisProduits,
                ...clavierProduits,
                ...accessoiresProduits,
            ]);

            setStatus("ok");
        } catch (err) {
            console.error("Erreur chargement produits :", err);
            setStatus("error");
        }
    };

    useEffect(() => {
        load();
    }, []);

    /* =====================================================
       SCROLL REVEAL ANIMATION
    ===================================================== */

    useEffect(() => {
        if (!("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px",
            }
        );

        const elements = document.querySelectorAll(
            ".product, .feature, .section-head"
        );

        elements.forEach((element, index) => {
            element.classList.add("js-revealed");
            element.style.setProperty(
                "--reveal-delay",
                `${(index % 6) * 65}ms`
            );
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, [status, info.length, listLengthPlaceholder()]);

    function listLengthPlaceholder() {
        return info.length;
    }

    /* =====================================================
       EFFECTS
    ===================================================== */

    useEffect(() => {
        if (!toast) return;

        const t = setTimeout(() => setToast(""), 2200);
        return () => clearTimeout(t);
    }, [toast]);

    useEffect(() => {
        document.body.style.overflow =
            drawer || selected || checkout ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [drawer, selected, checkout]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") {
                setDrawer(false);
                setSelected(null);

                if (!sending) closeCheckout();
            }
        };

        const onScroll = () => {
            setShowTop(window.scrollY > 500);

            shopRef.current?.style.setProperty(
                "--sy",
                String(Math.min(window.scrollY, 900))
            );
        };

        window.addEventListener("keydown", onKey);
        window.addEventListener("scroll", onScroll);

        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("scroll", onScroll);
        };
    }, [sending]);

    /* =====================================================
       ACTIONS
    ===================================================== */

    const toggleFav = (id) => {
        setFavs((f) =>
            f.includes(id)
                ? f.filter((x) => x !== id)
                : [...f, id]
        );
    };

    const addToCart = (pc) => {
        setCart((c) => ({
            ...c,
            [pc.id]: (c[pc.id] || 0) + 1,
        }));

        setBump((b) => b + 1);
        setToast(`✓ ${pc.title} ajouté au panier`);
    };

    const buyNow = (pc) => {
        setCart((c) => ({
            ...c,
            [pc.id]: Math.max(c[pc.id] || 0, 1),
        }));

        setSelected(null);
        openCheckout();
    };

    const changeQty = (id, delta) =>
        setCart((c) => {
            const q = (c[id] || 0) + delta;
            const next = { ...c };

            if (q <= 0) delete next[id];
            else next[id] = q;

            return next;
        });

    const openCheckout = () => {
        setDrawer(false);
        setDone(null);
        setErrors({});
        setSubmitError("");
        setCheckout(true);
    };

    const closeCheckout = () => {
        setCheckout(false);
        setFlipped(false);

        if (done) setDone(null);
    };

    const chooseCat = (name) => {
        setCat(name);
        setRam("all");
    };

    /* =====================================================
       DERIVED DATA
    ===================================================== */

    const counts = useMemo(() => {
        const c = {};

        info.forEach((p) => {
            c[p.category] = (c[p.category] || 0) + 1;
        });

        return c;
    }, [info]);

    const ramOptions = useMemo(
        () => [...new Set(info.map((p) => p.ram).filter(Boolean))],
        [info]
    );

    const showRamChips =
        ramOptions.length > 0 &&
        (cat === "all" || cat === "PC fixe" || cat === "PC portable");

    const [minP, maxP] = useMemo(() => {
        const prices = info.map((p) => Number(p.prise) || 0);

        if (!prices.length) return [0, 0];

        return [
            Math.min(...prices),
            Math.max(...prices),
        ];
    }, [info]);

    const priceLimit = maxPrice ?? maxP;

    const list = useMemo(() => {
        const q = search.trim().toLowerCase();

        let out = info.filter((p) => {
            const text = `
                ${p.title}
                ${p.category}
                ${p.cpu}
                ${p.gpu}
                ${p.ram}
                ${p.rom}
                ${p.resolution}
                ${p.taille}
                ${p.type}
                ${p.marque}
                ${p.model}
                ${p.switche}
                ${p.switch}
                ${p.rgb}
                ${p.connection}
                ${p.description}
                ${p.discription}
            `.toLowerCase();

            return (
                (!q || text.includes(q)) &&
                (cat === "all" || p.category === cat) &&
                (ram === "all" || p.ram === ram) &&
                (!onlyFavs || favs.includes(p.id)) &&
                Number(p.prise) <= priceLimit
            );
        });

        if (sort === "asc") {
            out = [...out].sort((a, b) => a.prise - b.prise);
        }

        if (sort === "desc") {
            out = [...out].sort((a, b) => b.prise - a.prise);
        }

        return out;
    }, [
        info, search, cat, ram, sort,
        onlyFavs, favs, priceLimit,
    ]);

    const cartItems = useMemo(
        () =>
            info
                .filter((p) => cart[p.id])
                .map((p) => ({
                    ...p,
                    qty: cart[p.id],
                })),
        [info, cart]
    );

    const cartCount = cartItems.reduce(
        (s, p) => s + p.qty,
        0
    );

    const cartTotal = cartItems.reduce(
        (s, p) => s + p.qty * Number(p.prise || 0),
        0
    );

    const resetFilters = () => {
        setSearch("");
        setCat("all");
        setRam("all");
        setSort("default");
        setOnlyFavs(false);
        setMaxPrice(null);
    };

    /* =====================================================
       VALIDATION
    ===================================================== */

    const validate = () => {
        const e = {};

        if (form.name.trim().length < 3) {
            e.name = "Entre ton nom complet";
        }

        if (!/^(0|\+?212)[5-7]\d{8}$/.test(
            form.phone.replace(/[\s.-]/g, "")
        )) {
            e.phone = "Numéro invalide (ex : 06 12 34 56 78)";
        }

        if (!form.city) {
            e.city = "Choisis ta ville";
        }

        if (form.address.trim().length < 6) {
            e.address = "Adresse trop courte";
        }

        if (pay === "card") {
            if (!luhn(card.number)) {
                e.number = "Numéro de carte invalide";
            }

            if (card.holder.trim().length < 3) {
                e.holder = "Nom du titulaire requis";
            }

            const m = card.exp.match(/^(\d{2})\/(\d{2})$/);

            if (!m || Number(m[1]) < 1 || Number(m[1]) > 12) {
                e.exp = "Date invalide";
            } else {
                const now = new Date();
                const expDate = new Date(
                    2000 + Number(m[2]),
                    Number(m[1]),
                    1
                );

                if (expDate <= now) {
                    e.exp = "Carte expirée";
                }
            }

            if (!/^\d{3,4}$/.test(card.cvc)) {
                e.cvc = "CVC invalide";
            }
        }

        return e;
    };

    /* =====================================================
       SUBMIT ORDER
    ===================================================== */

    const submitOrder = async (ev) => {
        ev.preventDefault();

        const errs = validate();
        setErrors(errs);

        if (Object.keys(errs).length) return;

        setSending(true);
        setSubmitError("");

        const payload = {
            customer: {
                name: form.name.trim(),
                phone: form.phone.replace(/[\s.-]/g, ""),
                city: form.city,
                address: form.address.trim(),
                note: form.note.trim(),
            },

            items: cartItems.map((p) => ({
                id: p.originalId,
                category: p.category,
                title: p.title,
                qty: p.qty,
                price: Number(p.prise),
            })),

            total: cartTotal,
            payment_method: pay,
            card_last4:
                pay === "card"
                    ? card.number.replace(/\D/g, "").slice(-4)
                    : null,
        };

        try {
            const res = await fetch(`${API}/api/commandes`, {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await res.json().catch(() => ({}));

            if (!res.ok) {
                throw new Error(
                    data.message || "Erreur serveur, réessaie."
                );
            }

            setDone({
                ref:
                    data.reference ||
                    data.id ||
                    `CMD-${Date.now().toString().slice(-6)}`,
                method: pay,
                total: cartTotal,
            });

            setCart({});
            setForm(EMPTY_FORM);
            setCard(EMPTY_CARD);
            setPay("cash");

        } catch (err) {
            console.log(err);
            setSubmitError(
                err.message || "Impossible d'envoyer la commande."
            );
        } finally {
            setSending(false);
        }
    };

    const setF = (k) => (e) =>
        setForm((f) => ({
            ...f,
            [k]: e.target.value,
        }));

    /* =====================================================
       PRODUCT SPECS
    ===================================================== */

    const renderSpecs = (pc, big = false) => {
        const specsClass = big ? "specs big" : "specs";

        const rows = {
            "Écran": [
                ["Résolution", pc.resolution],
                ["Taille", pc.taille],
                ["Type", pc.type],
                ["Marque", pc.marque],
                ["Modèle", pc.model],
            ],
            "Clavier": [
                ["Type", pc.type],
                ["Taille", pc.taille],
                ["Switch", pc.switche],
                ["RGB", pc.rgb],
                ["Connexion", pc.connection],
            ],
            "Accessoire": [
                ["Nom", pc.title],
                ["Description", pc.description],
            ],
            "Souris": [
                ["Type", pc.type],
                ["Marque", pc.marque],
                ["Modèle", pc.model],
                ["Connexion", pc.connection],
                ["RGB", pc.rgb],
            ],
        };

        const specs = rows[pc.category] || [
            ["CPU", pc.cpu],
            ["GPU", pc.gpu],
            ["RAM", pc.ram],
            ["SSD", pc.rom],
        ];

        return (
            <ul className={specsClass}>
                {specs.map(([label, value]) => (
                    <li key={label}>
                        <b>{label}</b>
                        <span>{value || "—"}</span>
                    </li>
                ))}
            </ul>
        );
    };

    /* =====================================================
       RENDER
    ===================================================== */

    return (
        <div className="shop" data-theme={theme} ref={shopRef}>

            <header className="topbar">
                <a className="logo" href="#top">
                    <span className="logo-dot" />
                    Ma Boutique
                </a>

                <nav>
                    <a href="#boutique">Boutique</a>
                    <a href="#pourquoi">Pourquoi nous</a>
                    <a href="#contact">Contact</a>
                </nav>

                <div className="top-actions">
                    <button
                        type="button"
                        className="icon-btn"
                        onClick={() =>
                            setTheme((t) =>
                                t === "light" ? "dark" : "light"
                            )
                        }
                        aria-label="Changer le thème"
                        title="Mode clair / sombre"
                    >
                        {theme === "light" ? <IconMoon /> : <IconSun />}
                    </button>

                    <button
                        type="button"
                        className="icon-btn cart-btn"
                        onClick={() => setDrawer(true)}
                        aria-label="Ouvrir le panier"
                    >
                        <IconCart />

                        {cartCount > 0 && (
                            <span className="cart-badge" key={bump}>
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            <section className="hero" id="top">
                <div className="hero-sky" aria-hidden="true">
                    <span className="hero-sun" />
                    <Palm className="palms palms-left" />
                    <Palm className="palms palms-right" />
                </div>

                <div className="hero-content">
                    <p className="hero-kicker">Collection 2026</p>

                    <h1>
                        <span>Le matériel</span>
                        <span className="hot">qui change</span>
                        <span>tout.</span>
                    </h1>

                    <p className="hero-sub">
                        PC fixes, portables, écrans, claviers et souris.
                        Livraison partout au Maroc, paiement à la livraison
                        ou par carte.
                    </p>

                    <div className="hero-btns">
                        <a className="btn-primary" href="#boutique">
                            Voir la boutique
                        </a>

                        <a className="btn-ghost" href="#pourquoi">
                            Pourquoi nous
                        </a>
                    </div>

                    {status === "ok" && (
                        <div className="hero-stats">
                            <div>
                                <b>{info.length}</b>
                                <span>produits</span>
                            </div>

                            <div>
                                <b>{CATEGORIES.length}</b>
                                <span>catégories</span>
                            </div>

                            <div>
                                <b>{fmt(minP)} DH</b>
                                <span>à partir de</span>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            <div className="ticker" aria-hidden="treu">
                <div className="ticker-track">
                    {[...TICKER, ...TICKER].map((t, i) => (
                        <span key={i}>{t}</span>
                    ))}
                </div>
            </div>

            <section className="toolbar" id="boutique">
                <div className="section-head">
                    <h2>
                        Toute la <em>boutique</em>
                    </h2>
                    <p>Cherche, filtre par catégorie, compare et commande.</p>
                </div>

                <input
                    className="search"
                    type="search"
                    placeholder="Rechercher (ex : i7, RTX, 16 Go, Logitech…)"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="chips cats">
                    <button
                        type="button"
                        className={`chip ${cat === "all" ? "active" : ""}`}
                        onClick={() => chooseCat("all")}
                    >
                        Tout <span className="count">{info.length}</span>
                    </button>

                    {CATEGORIES.map((c) => (
                        <button
                            type="button"
                            key={c.key}
                            data-cat={c.key}
                            className={`chip ${cat === c.name ? "active" : ""}`}
                            onClick={() => chooseCat(c.name)}
                        >
                            {c.name}
                            <span className="count">
                                {counts[c.name] || 0}
                            </span>
                        </button>
                    ))}
                </div>

                {showRamChips && (
                    <div className="chips">
                        <button
                            type="button"
                            className={`chip small ${ram === "all" ? "active" : ""}`}
                            onClick={() => setRam("all")}
                        >
                            Toute RAM
                        </button>

                        {ramOptions.map((r) => (
                            <button
                                type="button"
                                key={r}
                                className={`chip small ${ram === r ? "active" : ""}`}
                                onClick={() => setRam(r)}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                )}

                <button
                    type="button"
                    className={`chip small fav-chip ${onlyFavs ? "active" : ""}`}
                    onClick={() => setOnlyFavs((v) => !v)}
                >
                    Favoris ({favs.length})
                </button>

                <select
                    className="sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="default">Trier : par défaut</option>
                    <option value="asc">Prix : croissant</option>
                    <option value="desc">Prix : décroissant</option>
                </select>

                {status === "ok" && (
                    <p className="result-count">
                        {list.length} résultat{list.length > 1 ? "s" : ""}

                        {(search || cat !== "all" || ram !== "all" ||
                            onlyFavs || maxPrice !== null) && (
                            <button
                                type="button"
                                className="link-btn"
                                onClick={resetFilters}
                            >
                                Réinitialiser
                            </button>
                        )}
                    </p>
                )}
            </section>

            <main className="grid">
                {status === "loading" &&
                    Array.from({ length: 8 }).map((_, i) => (
                        <div className="product skeleton" key={i}>
                            <div className="sk sk-img" />
                            <div className="sk sk-line" />
                            <div className="sk sk-line short" />
                            <div className="sk sk-line shorter" />
                        </div>
                    ))}

                {status === "error" && (
                    <div className="state-box">
                        <div className="state-mark">×</div>
                        <h3>Impossible de charger les produits</h3>
                        <p>Vérifie que le serveur Laravel est bien lancé.</p>
                        <button type="button" onClick={load}>
                            Réessayer
                        </button>
                    </div>
                )}

                {status === "ok" && list.length === 0 && (
                    <div className="state-box">
                        <div className="state-mark">?</div>
                        <h3>Aucun résultat</h3>
                        <p>Essaie un autre mot-clé ou enlève les filtres.</p>
                        <button type="button" onClick={resetFilters}>
                            Tout afficher
                        </button>
                    </div>
                )}

                {status === "ok" &&
                    list.map((pc, i) => {
                        const fav = favs.includes(pc.id);
                        const inCart = cart[pc.id];

                        return (
                            <article
                                className="product"
                                key={pc.id}
                                data-cat={catKey(pc.category)}
                                style={{
                                    animationDelay: `${Math.min(i, 10) * 60}ms`,
                                    "--reveal-delay": `${(i % 6) * 65}ms`,
                                }}
                            >
                                <div
                                    className="product-media"
                                    onClick={() => setSelected(pc)}
                                >
                                    <ProductImg
                                        product={pc}
                                        alt={pc.title}
                                        loading="lazy"
                                    />

                                    {isGamer(pc) && (
                                        <span className="badge">Gamer</span>
                                    )}

                                    <span className="quick">
                                        Aperçu rapide
                                    </span>

                                    <button
                                        type="button"
                                        className={`heart ${fav ? "on" : ""}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleFav(pc.id);
                                        }}
                                        aria-label="Ajouter aux favoris"
                                    >
                                        <IconHeart />
                                    </button>
                                </div>

                                <div className="product-body">
                                    <span className="cat-tag">
                                        {pc.category}
                                    </span>

                                    <h2>{pc.title}</h2>

                                    {renderSpecs(pc)}

                                    <div className="product-foot">
                                        <p className="price">
                                            {fmt(pc.prise)} <small>DH</small>
                                        </p>

                                        <button
                                            type="button"
                                            className="add-btn"
                                            onClick={() => addToCart(pc)}
                                        >
                                            {inCart
                                                ? `Ajouté (${inCart}) +`
                                                : "Ajouter"}
                                        </button>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
            </main>

            <section className="features" id="pourquoi">
                <h2>Pourquoi choisir Ma Boutique ?</h2>

                <div className="features-grid">
                    {FEATURES.map((f, i) => (
                        <div
                            className="feature"
                            key={f.title}
                            style={{
                                animationDelay: `${i * 90}ms`,
                                "--reveal-delay": `${i * 90}ms`,
                            }}
                        >
                            <span className="feature-icon">{f.icon}</span>
                            <h3>{f.title}</h3>
                            <p>{f.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="footer" id="contact">
                <p>
                    © 2026 Ma Boutique — Carte bancaire ou paiement à la livraison
                </p>

                <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    Une question ? Contacte-nous sur WhatsApp
                </a>
            </footer>

            <a
                className="float-wa"
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Contact WhatsApp"
            >
                WhatsApp
            </a>

            <button
                type="button"
                className={`to-top ${showTop ? "show" : ""}`}
                onClick={() =>
                    window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                    })
                }
                aria-label="Remonter"
            >
                ↑
            </button>

            {selected && (
                <div
                    className="modal-wrap"
                    onClick={() => setSelected(null)}
                >
                    <div
                        className="modal"
                        data-cat={catKey(selected.category)}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="modal-close"
                            onClick={() => setSelected(null)}
                            aria-label="Fermer"
                        >
                            ✕
                        </button>

                        <ProductImg
                            product={selected}
                            alt={selected.title}
                        />

                        <div className="modal-info">
                            <div className="tags">
                                <span className="cat-tag">
                                    {selected.category}
                                </span>

                                {isGamer(selected) && (
                                    <span className="badge static">
                                        Gamer
                                    </span>
                                )}
                            </div>

                            <h2>{selected.title}</h2>

                            {renderSpecs(selected, true)}

                            <p className="price big-price">
                                {fmt(selected.prise)} <small>DH</small>
                            </p>

                            <div className="modal-btns">
                                <button
                                    type="button"
                                    className="buy-btn"
                                    onClick={() => buyNow(selected)}
                                >
                                    Acheter maintenant
                                </button>

                                <button
                                    type="button"
                                    className="add-btn"
                                    onClick={() => addToCart(selected)}
                                >
                                    Ajouter au panier
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div
                className={`overlay ${drawer ? "open" : ""}`}
                onClick={() => setDrawer(false)}
            />

            <aside className={`drawer ${drawer ? "open" : ""}`}>
                <div className="drawer-head">
                    <h3>Mon panier ({cartCount})</h3>

                    <button
                        type="button"
                        onClick={() => setDrawer(false)}
                        aria-label="Fermer"
                    >
                        ✕
                    </button>
                </div>

                <div className="drawer-body">
                    {cartItems.length === 0 && (
                        <div className="empty">
                            <div className="state-mark">∅</div>
                            <p>Ton panier est vide pour le moment.</p>
                        </div>
                    )}

                    {cartItems.map((p) => (
                        <div
                            className="cart-row"
                            key={p.id}
                            data-cat={catKey(p.category)}
                        >
                            <ProductImg product={p} alt="" />

                            <div className="cart-info">
                                <strong>{p.title}</strong>
                                <span>{fmt(p.prise)} DH</span>

                                <div className="qty">
                                    <button
                                        type="button"
                                        onClick={() => changeQty(p.id, -1)}
                                    >
                                        −
                                    </button>

                                    <em>{p.qty}</em>

                                    <button
                                        type="button"
                                        onClick={() => changeQty(p.id, 1)}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <b className="line-total">
                                {fmt(p.qty * p.prise)} DH
                            </b>
                        </div>
                    ))}
                </div>

                {cartItems.length > 0 && (
                    <div className="drawer-foot">
                        <div className="total">
                            <span>Total</span>
                            <b>{fmt(cartTotal)} DH</b>
                        </div>

                        <button
                            type="button"
                            className="buy-btn"
                            onClick={openCheckout}
                        >
                            Passer la commande →
                        </button>

                        <button
                            type="button"
                            className="clear-btn"
                            onClick={() => setCart({})}
                        >
                            Vider le panier
                        </button>
                    </div>
                )}
            </aside>

            {checkout && (
                <div
                    className="modal-wrap"
                    onClick={() => !sending && closeCheckout()}
                >
                    <div
                        className="checkout"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="modal-close"
                            onClick={closeCheckout}
                            disabled={sending}
                            aria-label="Fermer"
                        >
                            ✕
                        </button>

                        {done ? (
                            <div className="success">
                                <div className="check">
                                    <svg viewBox="0 0 52 52">
                                        <circle cx="26" cy="26" r="24" />
                                        <path d="M14 27 l8 8 l16 -17" />
                                    </svg>
                                </div>

                                <h2>Commande confirmée !</h2>

                                <p className="ref">
                                    Référence : <b>{done.ref}</b>
                                </p>

                                <p>
                                    Total : <b>{fmt(done.total)} DH</b> —{" "}
                                    {done.method === "card"
                                        ? "paiement par carte"
                                        : "paiement à la livraison"}
                                </p>

                                <p className="muted">
                                    On te contactera très vite pour confirmer la livraison.
                                </p>

                                <button
                                    type="button"
                                    className="buy-btn"
                                    onClick={closeCheckout}
                                >
                                    Continuer mes achats
                                </button>
                            </div>
                        ) : (
                            <form
                                className="checkout-grid"
                                onSubmit={submitOrder}
                                noValidate
                            >
                                <div className="checkout-main">
                                    <h2>Finaliser ma commande</h2>

                                    <h3 className="step">
                                        1. Tes informations
                                    </h3>

                                    <div className="fields">
                                        <Field
                                            label="Nom complet"
                                            error={errors.name}
                                        >
                                            <input
                                                value={form.name}
                                                onChange={setF("name")}
                                                placeholder="Ahmed El Idrissi"
                                                autoComplete="name"
                                            />
                                        </Field>

                                        <Field
                                            label="Téléphone"
                                            error={errors.phone}
                                        >
                                            <input
                                                value={form.phone}
                                                onChange={setF("phone")}
                                                placeholder="06 12 34 56 78"
                                                inputMode="tel"
                                                autoComplete="tel"
                                            />
                                        </Field>

                                        <Field
                                            label="Ville"
                                            error={errors.city}
                                        >
                                            <select
                                                value={form.city}
                                                onChange={setF("city")}
                                            >
                                                <option value="">
                                                    — Choisir —
                                                </option>

                                                {CITIES.map((c) => (
                                                    <option key={c} value={c}>
                                                        {c}
                                                    </option>
                                                ))}
                                            </select>
                                        </Field>

                                        <Field
                                            label="Adresse de livraison"
                                            error={errors.address}
                                        >
                                            <input
                                                value={form.address}
                                                onChange={setF("address")}
                                                placeholder="N°, rue, quartier"
                                                autoComplete="street-address"
                                            />
                                        </Field>

                                        <div className="full">
                                            <Field label="Note (optionnel)">
                                                <textarea
                                                    rows="2"
                                                    value={form.note}
                                                    onChange={setF("note")}
                                                    placeholder="Ex : appeler avant de livrer"
                                                />
                                            </Field>
                                        </div>
                                    </div>

                                    <h3 className="step">
                                        2. Mode de paiement
                                    </h3>

                                    <div className="pay-options">
                                        <button
                                            type="button"
                                            className={`pay-tile ${pay === "cash" ? "active" : ""}`}
                                            onClick={() => setPay("cash")}
                                        >
                                            <span className="pay-icon">DH</span>
                                            <strong>À la livraison</strong>
                                            <small>
                                                Tu paies en espèces à la réception
                                            </small>
                                        </button>

                                        <button
                                            type="button"
                                            className={`pay-tile ${pay === "card" ? "active" : ""}`}
                                            onClick={() => setPay("card")}
                                        >
                                            <span className="pay-icon">CB</span>
                                            <strong>Carte bancaire</strong>
                                            <small>Visa, Mastercard, CMI</small>
                                        </button>
                                    </div>

                                    {pay === "card" && (
                                        <div className="card-zone">
                                            <div
                                                className={`credit-card ${flipped ? "flipped" : ""}`}
                                            >
                                                <div className="cc-face cc-front">
                                                    <div className="cc-top">
                                                        <span className="cc-chip" />
                                                        <b>{cardBrand(card.number)}</b>
                                                    </div>

                                                    <div className="cc-number">
                                                        {card.number || "•••• •••• •••• ••••"}
                                                    </div>

                                                    <div className="cc-bottom">
                                                        <div>
                                                            <small>TITULAIRE</small>
                                                            <span>
                                                                {card.holder || "NOM PRÉNOM"}
                                                            </span>
                                                        </div>

                                                        <div>
                                                            <small>EXPIRE</small>
                                                            <span>
                                                                {card.exp || "MM/AA"}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="cc-face cc-back">
                                                    <div className="cc-stripe" />

                                                    <div className="cc-cvc">
                                                        <small>CVC</small>
                                                        <span>
                                                            {card.cvc || "•••"}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="fields">
                                                <div className="full">
                                                    <Field
                                                        label="Numéro de carte"
                                                        error={errors.number}
                                                    >
                                                        <input
                                                            value={card.number}
                                                            onChange={(e) =>
                                                                setCard((c) => ({
                                                                    ...c,
                                                                    number: formatCardNumber(e.target.value),
                                                                }))
                                                            }
                                                            placeholder="1234 5678 9012 3456"
                                                            inputMode="numeric"
                                                            autoComplete="cc-number"
                                                        />
                                                    </Field>
                                                </div>

                                                <div className="full">
                                                    <Field
                                                        label="Nom du titulaire"
                                                        error={errors.holder}
                                                    >
                                                        <input
                                                            value={card.holder}
                                                            onChange={(e) =>
                                                                setCard((c) => ({
                                                                    ...c,
                                                                    holder: e.target.value.toUpperCase(),
                                                                }))
                                                            }
                                                            placeholder="AHMED EL IDRISSI"
                                                            autoComplete="cc-name"
                                                        />
                                                    </Field>
                                                </div>

                                                <Field
                                                    label="Expiration"
                                                    error={errors.exp}
                                                >
                                                    <input
                                                        value={card.exp}
                                                        onChange={(e) =>
                                                            setCard((c) => ({
                                                                ...c,
                                                                exp: formatExpiry(e.target.value),
                                                            }))
                                                        }
                                                        placeholder="MM/AA"
                                                        inputMode="numeric"
                                                        autoComplete="cc-exp"
                                                    />
                                                </Field>

                                                <Field
                                                    label="CVC"
                                                    error={errors.cvc}
                                                >
                                                    <input
                                                        value={card.cvc}
                                                        onFocus={() => setFlipped(true)}
                                                        onBlur={() => setFlipped(false)}
                                                        onChange={(e) =>
                                                            setCard((c) => ({
                                                                ...c,
                                                                cvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                                                            }))
                                                        }
                                                        placeholder="123"
                                                        inputMode="numeric"
                                                        autoComplete="cc-csc"
                                                    />
                                                </Field>
                                            </div>

                                            <p className="secure">
                                                Paiement sécurisé — tes données bancaires ne sont jamais stockées.
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <aside className="checkout-side">
                                    <h3>Récapitulatif</h3>

                                    <div className="mini-list">
                                        {cartItems.map((p) => (
                                            <div className="mini-row" key={p.id}>
                                                <ProductImg product={p} alt="" />

                                                <div>
                                                    <strong>{p.title}</strong>
                                                    <span>Qté : {p.qty}</span>
                                                </div>

                                                <b>
                                                    {fmt(p.qty * p.prise)} DH
                                                </b>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="sum-line">
                                        <span>Sous-total</span>
                                        <b>{fmt(cartTotal)} DH</b>
                                    </div>

                                    <div className="sum-line">
                                        <span>Livraison</span>
                                        <b className="free">Gratuite</b>
                                    </div>

                                    <div className="sum-line total">
                                        <span>Total</span>
                                        <b>{fmt(cartTotal)} DH</b>
                                    </div>

                                    {submitError && (
                                        <p className="submit-error">
                                            {submitError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        className="buy-btn"
                                        disabled={sending || cartItems.length === 0}
                                    >
                                        {sending ? (
                                            <span className="spinner" />
                                        ) : pay === "card" ? (
                                            `Payer ${fmt(cartTotal)} DH`
                                        ) : (
                                            "Confirmer la commande"
                                        )}
                                    </button>

                                    <p className="muted small">
                                        {pay === "cash"
                                            ? "Tu paieras en espèces au livreur."
                                            : "Le montant sera débité à la validation."}
                                    </p>
                                </aside>
                            </form>
                        )}
                    </div>
                </div>
            )}

            <div className={`toast ${toast ? "show" : ""}`}>
                {toast}
            </div>
        </div>
    );
}
