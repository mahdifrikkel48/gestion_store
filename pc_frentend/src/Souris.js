
import { useState } from "react";
import logo from "./icon.jpeg";

export default function Souris() {

    let [name, setname] = useState("");
    let [discription, setdiscription] = useState("");
    let [prix, setprix] = useState("");
    let [image, setimage] = useState(null);

    let [loading, setloading] = useState(false);
    let [message, setmessage] = useState(null);

    let reset = () => {
        setname("");
        setdiscription("");
        setprix("");
        setimage(null);

        // Reset file input
        document.getElementById("image").value = "";
    };

    let souris = (e) => {

        e.preventDefault();

        setloading(true);
        setmessage(null);

        // Create FormData
        let formData = new FormData();

        formData.append("name", name);
        formData.append("discription", discription);
        formData.append("prix", prix);
        formData.append("image", image);

        fetch("http://127.0.0.1:8000/api/souris", {
            method: "POST",
            headers: {
                "Accept": "application/json"
            },
            body: formData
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
                    text: "Souris ajoutée avec succès !"
                });

                reset();
            })
            .catch((err) => {

                console.log(err);

                setmessage({
                    type: "error",
                    text: "Erreur : la souris n'a pas été ajoutée"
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

                        <h1>Ajoutez une souris à votre catalogue</h1>

                        <p>
                            Renseignez le nom, la description et le prix
                            de la souris pour la publier.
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

                    <a href="/AdminChoix" className="back">
                        ← Retour
                    </a>

                    <div className="form-head">

                        <h2>Ajouter une souris</h2>

                        <p>
                            Remplissez les informations de la souris
                            pour l'ajouter à la boutique.
                        </p>

                    </div>

                    <form onSubmit={souris}>

                        {/* Informations générales */}

                        <div className="section-title">
                            Informations générales
                        </div>

                        <div className="grid">

                            <div className="field full">

                                <label htmlFor="name">
                                    Nom de la souris
                                </label>

                                <input
                                    id="name"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setname(e.target.value)}
                                    placeholder="Ex : Logitech G502 Hero"
                                    required
                                />

                            </div>

                            <div className="field full">

                                <label htmlFor="image">
                                    Image de la souris
                                </label>

                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setimage(e.target.files[0])
                                    }
                                    required
                                />

                            </div>

                            <div className="field full">

                                <label htmlFor="discription">
                                    Description
                                </label>

                                <textarea
                                    id="discription"
                                    value={discription}
                                    onChange={(e) =>
                                        setdiscription(e.target.value)
                                    }
                                    placeholder="Ex : Souris gaming filaire, 25 000 DPI, 11 boutons programmables..."
                                />

                            </div>

                        </div>

                        {/* Prix */}

                        <div className="section-title">
                            Prix
                        </div>

                        <div className="grid">

                            <div className="field full">

                                <label htmlFor="prix">
                                    Prix (DH)
                                </label>

                                <input
                                    id="prix"
                                    type="number"
                                    min="0"
                                    value={prix}
                                    onChange={(e) => setprix(e.target.value)}
                                    placeholder="Ex : 450"
                                    required
                                />

                            </div>

                        </div>

                        {/* Message */}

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

                        {/* Button */}

                        <button
                            type="submit"
                            className="btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Envoi en cours..."
                                : "Ajouter la souris"}
                        </button>

                    </form>

                </main>

            </div>
        </div>
    );
}
