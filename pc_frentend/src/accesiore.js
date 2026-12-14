
import { useState } from "react";
import logo from "./icon.jpeg";

export default function Accesiore() {
    let [name, setname] = useState("");
    let [description, setdescription] = useState("");
    let [prix, setprix] = useState("");
    let [image, setimage] = useState(null);

    let [loading, setloading] = useState(false);
    let [message, setmessage] = useState(null);

    let reset = () => {
        setname("");
        setdescription("");
        setprix("");
        setimage(null);
        document.getElementById("image").value = "";
    };

    let accesiore = (e) => {
        e.preventDefault();
        setloading(true);
        setmessage(null);

        let formData = new FormData();

        formData.append("name", name);
        formData.append("description", description);
        formData.append("prix", prix);
        formData.append("image", image);

        fetch("http://127.0.0.1:8000/api/accesior", {
            method: "POST",
            headers: {
                "Accept": "application/json",
            },
            body: formData,
        })
            .then(async (res) => {
                let data = await res.json();

                if (!res.ok) {
                    console.log(data.errors);
                    throw new Error("Erreur HTTP: " + res.status);
                }

                return data;
            })
            .then((data) => {
                console.log(data);
                setmessage({
                    type: "success",
                    text: "Accessoire ajouté avec succès !"
                });
                reset();
            })
            .catch((err) => {
                console.log(err);
                setmessage({
                    type: "error",
                    text: "Erreur : l'accessoire n'a pas été ajouté"
                });
            })
            .finally(() => setloading(false));
    };

    return (
        <div className="page">
            <div className="shell">

                {/* ===== Sidebar ===== */}
                <aside className="side">
                    <div className="logo-wrap">
                        <img
                            src={logo}
                            alt="PCMarket - Only Original"
                            className="logo"
                        />
                    </div>

                    <div className="side-body">
                        <h1>Ajoutez un accessoire à votre catalogue</h1>

                        <p>
                            Renseignez le nom, la description et le prix
                            de l'accessoire pour le publier.
                        </p>

                        <ul>
                            <li>Publication rapide</li>
                            <li>Fiche claire et détaillée</li>
                            <li>Visible par tous les acheteurs</li>
                        </ul>
                    </div>
                </aside>

                {/* ===== Formulaire ===== */}
                <main className="form">
                    <a href="/admin" className="back">← Retour</a>

                    <div className="form-head">
                        <h2>Ajouter un accessoire</h2>
                        <p>
                            Remplissez les informations de l'accessoire
                            pour l'ajouter à la boutique.
                        </p>
                    </div>

                    <form onSubmit={accesiore}>

                        <div className="section-title">
                            Informations générales
                        </div>

                        <div className="grid">

                            <div className="field full">
                                <label htmlFor="name">
                                    Nom de l'accessoire
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setname(e.target.value)}
                                    placeholder="Ex : Clavier mécanique RGB"
                                    required
                                />
                            </div>

                            {/* Image */}
                            <div className="field full">
                                <label htmlFor="image">
                                    Image de l'accessoire
                                </label>

                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setimage(e.target.files[0])}
                                    required
                                />
                            </div>

                            <div className="field full">
                                <label htmlFor="description">
                                    Description
                                </label>

                                <textarea
                                    id="description"
                                    value={description}
                                    onChange={(e) => setdescription(e.target.value)}
                                    placeholder="Ex : Switches rouges, rétroéclairage RGB, connexion USB..."
                                />
                            </div>
                        </div>

                        <div className="section-title">Prix</div>

                        <div className="grid">
                            <div className="field full">
                                <label htmlFor="prix">Prix (DH)</label>

                                <input
                                    id="prix"
                                    type="number"
                                    min="0"
                                    value={prix}
                                    onChange={(e) => setprix(e.target.value)}
                                    placeholder="Ex : 350"
                                    required
                                />
                            </div>
                        </div>

                        {message && (
                            <div
                                className={
                                    message.type === "success"
                                        ? "alert alert-success"
                                        : "alert alert-error"
                                }
                                role="alert"
                            >
                                {message.text}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Envoi en cours..."
                                : "Ajouter l'accessoire"}
                        </button>

                    </form>
                </main>
            </div>
        </div>
    );
}
