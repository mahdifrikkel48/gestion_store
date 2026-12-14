import { Link } from "react-router-dom";
import logo from "./icon.jpeg"; // 3dl l-path 7asab l-projet dyalek

// Kol carte = wa7ed noo3 mn les produits li y9der admin yzid.
// 3dl "to" 7asab les routes dyalek. "soon: true" = ba9i ma tkhdemch.
const types = [
    {
        icon: "💻",
        titre: "PC Portable",
        desc: "Ajouter un ordinateur portable avec CPU, GPU, RAM, stockage, écran et batterie.",
        to: "/addpcpo",
    },
    {
        icon: "🖥️",
        titre: "PC Bureau",
        desc: "Ajouter un ordinateur de bureau avec ses composants et son prix.",
        to: "/addpc",
    },
    {
        icon: "📺",
        titre: "écran",
        desc: "Souris, claviers, casques et autres accessoires.",
        to: "/ecran",
        soon: false,
    },
    {
        icon: "⌨️",
        titre: "clavier",
        desc: "clavier",
        to: "/clavier",
        soon: false,
    },
    {
        icon: "🖱️",
        titre: "souris",
        desc: "souris",
        to: "/souris",
        soon: false,
    },
    {
        icon: "🧩",
        titre: "accesior",
        desc: "accesior",
        to: "/accesior",
        soon: false,
    },
    
];

export default function AdminChoix() {
    let logout = () => {
        // 7ayed token w rje3 l login (3dl 7asab l-auth dyalek)
        localStorage.removeItem("token");
        window.location.href = "/login";
    };

    return (
        <div className="page">
            <div className="admin">
                <header className="topbar">
                    <img src={logo} alt="PCMarket" className="topbar-logo" />
                    <button type="button" className="btn-ghost" onClick={logout}>
                        Déconnexion
                    </button>
                </header>
               <a href="/admin" className="back">← Retour à l'espace admin</a>

                <div className="admin-head">
                    <h1 className="title">Que voulez-vous ajouter ?</h1>
                    <p className="subtitle">
                        Choisissez le type de produit à publier sur PCMarket.
                    </p>
                </div>

                <section className="tools">
                    {types.map((t, i) =>
                        t.soon ? (
                            <div
                                key={t.titre}
                                className="tool disabled"
                                style={{ "--i": i }}
                                aria-disabled="true"
                            >
                                <div className="tool-icon">{t.icon}</div>
                                <h3>{t.titre}</h3>
                                <p>{t.desc}</p>
                                <span className="soon">Bientôt</span>
                            </div>
                        ) : (
                            <a
                                key={t.titre}
                                href={t.to}
                                className="tool"
                                style={{ "--i": i }}
                            >
                                <div className="tool-icon">{t.icon}</div>
                                <h3>{t.titre}</h3>
                                <p>{t.desc}</p>
                            </a>
                        )
                    )}
                </section>
            </div>
        </div>
    );
}