
import { useState } from "react";
import logo from "./icon.jpeg";

export default function Addecran() {
    let [resolution, setresolution] = useState("");
    let [taille, settaille] = useState("");
    let [type, settype] = useState("");
    let [marque, setmarque] = useState("");
    let [model, setmodel] = useState("");
    let [prix, setprix] = useState("");
    let [image, setimage] = useState(null);

    let [loading, setloading] = useState(false);
    let [message, setmessage] = useState(null);

    let reset = () => {
        setresolution("");
        settaille("");
        settype("");
        setmarque("");
        setmodel("");
        setprix("");
        setimage(null);
        document.getElementById("image").value = "";
    };

    let ecran = (e) => {
        e.preventDefault();
        setloading(true);
        setmessage(null);

        let formData = new FormData();

        formData.append("resolution", resolution);
        formData.append("taille", taille);
        formData.append("type", type);
        formData.append("marque", marque);
        formData.append("model", model);
        formData.append("prix", prix);
        formData.append("image", image);

        fetch("http://127.0.0.1:8000/api/addecran", {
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
                    text: "Écran ajouté avec succès !"
                });
                reset();
            })
            .catch((err) => {
                console.log(err);
                setmessage({
                    type: "error",
                    text: "Erreur : l'écran n'a pas été ajouté"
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
                        <h1>Ajoutez un écran à votre catalogue</h1>

                        <p>
                            Renseignez la marque, le modèle et les
                            caractéristiques de l'écran pour le publier.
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
                        <h2>Ajouter un écran</h2>
                        <p>
                            Remplissez les informations de l'écran
                            pour l'ajouter à la boutique.
                        </p>
                    </div>

                    <form onSubmit={ecran}>

                        {/* --- Identification --- */}
                        <div className="section-title">Identification</div>

                        <div className="grid">
                            <div className="field">
                                <label htmlFor="marque">Marque</label>
                                <input
                                    id="marque"
                                    type="text"
                                    value={marque}
                                    onChange={(e) => setmarque(e.target.value)}
                                    placeholder="Ex : Samsung"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="model">Modèle</label>
                                <input
                                    id="model"
                                    type="text"
                                    value={model}
                                    onChange={(e) => setmodel(e.target.value)}
                                    placeholder="Ex : Odyssey G5"
                                    required
                                />
                            </div>

                            {/* Image */}
                            <div className="field full">
                                <label htmlFor="image">Image de l'écran</label>
                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setimage(e.target.files[0])}
                                    required
                                />
                            </div>
                        </div>

                        {/* --- Caractéristiques --- */}
                        <div className="section-title">Caractéristiques</div>

                        <div className="grid">
                            <div className="field">
                                <label htmlFor="resolution">Résolution</label>
                                <input
                                    id="resolution"
                                    type="text"
                                    value={resolution}
                                    onChange={(e) => setresolution(e.target.value)}
                                    placeholder="Ex : 2560 x 1440 (2K)"
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="taille">Taille</label>
                                <input
                                    id="taille"
                                    type="text"
                                    value={taille}
                                    onChange={(e) => settaille(e.target.value)}
                                    placeholder='Ex : 27"'
                                />
                            </div>

                            <div className="field full">
                                <label htmlFor="type">Type de dalle</label>
                                <input
                                    id="type"
                                    type="text"
                                    value={type}
                                    onChange={(e) => settype(e.target.value)}
                                    placeholder="Ex : IPS, VA, OLED, 144 Hz"
                                />
                            </div>
                        </div>

                        {/* --- Prix --- */}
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
                                    placeholder="Ex : 2500"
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
                            {loading ? "Envoi en cours..." : "Ajouter l'écran"}
                        </button>

                    </form>
                </main>
            </div>
        </div>
    );
}
