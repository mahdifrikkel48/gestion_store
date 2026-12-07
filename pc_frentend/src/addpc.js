
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./logo.avif";

export default function Addpc() {
  const [title, settitle] = useState("");
  const [prise, setprise] = useState("");
  const [discription, setdiscription] = useState("");
  const [cpu, setcpu] = useState("");
  const [gpu, setgpu] = useState("");
  const [ram, setram] = useState("");
  const [rom, setrom] = useState("");
  const [psu, setpsu] = useState("");
  const [cartemere, setcartemere] = useState("");
  const [biotier, setbiotier] = useState("");

  const [msg, setmsg] = useState("");
  const [loading, setloading] = useState(false);

  const add = async (e) => {
    e.preventDefault();

    setmsg("");
    setloading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/addpc", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({
          title,
          prise,
          discription,
          cpu,
          gpu,
          ram,
          rom,
          psu,
          cartemere,
          biotier,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Erreur lors de l'ajout du PC"
        );
      }

      // Success message
      setmsg("PC ajouté avec succès ✓");

      // Clear all fields after successful submission
      settitle("");
      setprise("");
      setdiscription("");
      setcpu("");
      setgpu("");
      setram("");
      setrom("");
      setpsu("");
      setcartemere("");
      setbiotier("");

      console.log(data);

    } catch (err) {
      console.error(err);
      setmsg(err.message || "Une erreur est survenue, réessayez.");
    } finally {
      setloading(false);
    }
  };

  return (
    <div className="page">
      <div className="orb o1"></div>
      <div className="orb o2"></div>
      <div className="orb o3"></div>

      <div className="card shell">

        <aside className="side">
          <div className="logo-wrap">
            <img
              src={logo}
              alt="PCMarket - Only Original"
              className="logo"
            />
          </div>

          <div className="side-body">
            <h1>Vendez votre PC en quelques minutes</h1>

            <p>
              Remplissez les caractéristiques de votre machine
              et publiez votre annonce.
            </p>

            <ul>
              <li>Publication rapide</li>
              <li>Annonce claire et détaillée</li>
              <li>Visible par tous les acheteurs</li>
            </ul>
          </div>
        </aside>

        <form className="form" onSubmit={add}>

          <Link to="/admin" className="back">
            ← Retour à l'espace admin
          </Link>

          <div className="form-head">
            <h2>Ajouter une annonce</h2>
            <p>Tous les champs sont importants pour l'acheteur.</p>
          </div>

          <div className="section-title">
            Informations générales
          </div>

          <div className="grid">

            <div className="field full">
              <label>Titre de l'annonce</label>
              <input
                type="text"
                value={title}
                onChange={(e) => settitle(e.target.value)}
                placeholder="Saisir le titre de votre annonce"
                required
              />
            </div>

            <div className="field full">
              <label>Prix (DH)</label>
              <input
                type="number"
                min="0"
                value={prise}
                onChange={(e) => setprise(e.target.value)}
                placeholder="Saisir le prix du produit"
                required
              />
            </div>

            <div className="field full">
              <label>Description</label>
              <textarea
                rows="4"
                value={discription}
                onChange={(e) => setdiscription(e.target.value)}
                placeholder="Saisir la description du produit"
                required
              ></textarea>
            </div>

          </div>

          <div className="section-title">
            Configuration
          </div>

          <div className="grid">

            <div className="field">
              <label>CPU</label>
              <input
                type="text"
                value={cpu}
                onChange={(e) => setcpu(e.target.value)}
                placeholder="Ex: Ryzen 5 5600"
                required
              />
            </div>

            <div className="field">
              <label>GPU</label>
              <input
                type="text"
                value={gpu}
                onChange={(e) => setgpu(e.target.value)}
                placeholder="Ex: RTX 3060"
                required
              />
            </div>

            <div className="field">
              <label>RAM</label>
              <input
                type="text"
                value={ram}
                onChange={(e) => setram(e.target.value)}
                placeholder="Ex: 16 GB DDR4"
                required
              />
            </div>

            <div className="field">
              <label>Stockage</label>
              <input
                type="text"
                value={rom}
                onChange={(e) => setrom(e.target.value)}
                placeholder="Ex: SSD 512 GB"
                required
              />
            </div>

            <div className="field">
              <label>PSU</label>
              <input
                type="text"
                value={psu}
                onChange={(e) => setpsu(e.target.value)}
                placeholder="Ex: 650W"
                required
              />
            </div>

            <div className="field">
              <label>Carte mère</label>
              <input
                type="text"
                value={cartemere}
                onChange={(e) => setcartemere(e.target.value)}
                placeholder="Ex: ASUS B450"
                required
              />
            </div>

            <div className="field full">
              <label>Boîtier</label>
              <input
                type="text"
                value={biotier}
                onChange={(e) => setbiotier(e.target.value)}
                placeholder="Ex: NZXT H510"
                required
              />
            </div>

          </div>

          <button
            type="submit"
            className="btn"
            disabled={loading}
          >
            {loading ? "Publication en cours..." : "Publier l'annonce"}
          </button>

          {msg && (
            <p className="alert alert-success">
              {msg}
            </p>
          )}

        </form>
      </div>
    </div>
  );
}
