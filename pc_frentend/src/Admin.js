import { Link, useNavigate } from "react-router-dom";
import logo from "./icon.jpeg";

const tools = [
  { title: "Ajouter un PC", desc: "Publier une nouvelle annonce avec toute la configuration.", to: "/AdminChoix", icon: "+" },
  { title: "Liste des annonces", desc: "Consulter toutes les annonces publiées.", to: null, icon: "≡" },
  { title: "Modifier une annonce", desc: "Changer le prix, la description ou les composants.", to:"/upt", icon: "✎" },
  { title: "Supprimer une annonce", desc: "Retirer une annonce vendue ou expirée.", to: "/suprimer", icon: "×" },
  { title: "Utilisateurs", desc: "Gérer les comptes et les accès.", to: null, icon: "◉" },
  { title: "Statistiques", desc: "Suivre les ventes et les visites.", to: null, icon: "▲" },
];

export default function Admin() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="page">
      <div className="orb o1"></div>
      <div className="orb o2"></div>
      <div className="orb o3"></div>

      <div className="card admin">
        <header className="topbar">
          <img src={logo} alt="PCMarket" className="topbar-logo" />
          <button className="btn-ghost" onClick={logout}>Déconnexion</button>
        </header>

        <div className="admin-head">
          <h1 className="title">Espace administrateur</h1>
          <p className="subtitle">Choisissez une action à effectuer.</p>
        </div>

        <div className="tools">
          {tools.map((t, i) => {
            const content = (
              <>
                <span className="tool-icon">{t.icon}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
                {!t.to && <span className="soon">Bientôt</span>}
              </>
            );

            return t.to ? (
              <Link key={t.title} to={t.to} className="tool" style={{ "--i": i }}>
                {content}
              </Link>
            ) : (
              <div key={t.title} className="tool disabled" style={{ "--i": i }}>
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}