
import { useState } from "react";
import logo from "./icon.jpeg";

export default function Clavier() {

    const [type, settype] = useState("");
    const [taille, settaille] = useState("");
    const [switche, setswitch] = useState("");
    const [rgb, setrgb] = useState("");
    const [connection, setconnection] = useState("");
    const [titre, settitre] = useState("");
    const [prix, setprix] = useState("");
    const [image, setimage] = useState(null);

    const [loading, setloading] = useState(false);
    const [message, setmessage] = useState(null);

    const reset = () => {
        settype("");
        settaille("");
        setswitch("");
        setrgb("");
        setconnection("");
        settitre("");
        setprix("");
        setimage(null);
        document.getElementById("image").value = "";
    };

    const clavier = async (e) => {
        e.preventDefault();

        setloading(true);
        setmessage(null);

        const clavierData = new FormData();

        clavierData.append("type", type);   
        clavierData.append("taille", taille);
        clavierData.append("switch", switche);
        clavierData.append("rgb", rgb);
        clavierData.append("connection", connection);
        clavierData.append("titre", titre);
        clavierData.append("prix", prix);
        clavierData.append("image", image);

        try {
            const res = await fetch("http://127.0.0.1:8000/api/clavier", {
                method: "POST",
                headers: {
                    "Accept": "application/json"
                },
                body: clavierData
            });

            const data = await res.json();

            if (!res.ok) {
                console.log(data.errors);
                throw new Error(
                    JSON.stringify(data.errors || data.message)
                );
            }

            console.log(data);

            setmessage({
                type: "success",
                text: "Clavier ajouté avec succès !"
            });

            reset();

        } catch (err) {
            console.log(err);

            setmessage({
                type: "error",
                text: "Erreur : le clavier n'a pas été ajouté"
            });

        } finally {
            setloading(false);
        }
    };

    return (
        <div className="page">
            <div className="shell">

                {/* Sidebar */}
                <aside className="side">

                    <div className="logo-wrap">
                        <img
                            src={logo}
                            alt="PCMarket - Only Original"
                            className="logo"
                        />
                    </div>

                    <div className="side-body">

                        <h1>Ajoutez un clavier à votre catalogue</h1>

                        <p>
                            Renseignez le titre, la marque et les
                            caractéristiques du clavier pour le publier.
                        </p>

                        <ul>
                            <li>Publication rapide</li>
                            <li>Fiche claire et détaillée</li>
                            <li>Visible par tous les acheteurs</li>
                        </ul>

                    </div>
                </aside>

                {/* Formulaire */}
                <main className="form">

                    <a href="/admin" className="back">
                        ← Retour
                    </a>

                    <div className="form-head">
                        <h2>Ajouter un clavier</h2>

                        <p>
                            Remplissez les informations du clavier
                            pour l'ajouter à la boutique.
                        </p>
                    </div>

                    <form onSubmit={clavier}>

                        {/* Identification */}
                        <div className="section-title">
                            Identification
                        </div>

                        <div className="grid">

                            <div className="field">
                                <label htmlFor="titre">Titre</label>

                                <input
                                    id="titre"
                                    type="text"
                                    value={titre}
                                    onChange={(e) => settitre(e.target.value)}
                                    placeholder="Ex : Logitech G Pro X"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="type">Type</label>

                                <input
                                    id="type"
                                    type="text"
                                    value={type}
                                    onChange={(e) => settype(e.target.value)}
                                    placeholder="Ex : Mécanique"
                                    required
                                />
                            </div>

                            {/* Image */}
                            <div className="field full">
                                <label htmlFor="image">
                                    Image du clavier
                                </label>

                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setimage(e.target.files[0])}
                                    required
                                />
                            </div>

                        </div>

                        {/* Caractéristiques */}
                        <div className="section-title">
                            Caractéristiques
                        </div>

                        <div className="grid">

                            <div className="field">
                                <label htmlFor="taille">Taille</label>

                                <input
                                    id="taille"
                                    type="text"
                                    value={taille}
                                    onChange={(e) => settaille(e.target.value)}
                                    placeholder="Ex : 60%, TKL, Full Size"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="switch">Switch</label>

                                <input
                                    id="switch"
                                    type="text"
                                    value={switche}
                                    onChange={(e) => setswitch(e.target.value)}
                                    placeholder="Ex : Red, Blue, Brown"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="rgb">RGB</label>

                                <input
                                    id="rgb"
                                    type="text"
                                    value={rgb}
                                    onChange={(e) => setrgb(e.target.value)}
                                    placeholder="Ex : RGB / No RGB"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="connection">Connection</label>

                                <input
                                    id="connection"
                                    type="text"
                                    value={connection}
                                    onChange={(e) => setconnection(e.target.value)}
                                    placeholder="Ex : USB / Bluetooth"
                                    required
                                />
                            </div>

                        </div>

                        {/* Prix */}
                        <div className="section-title">
                            Prix
                        </div>

                        <div className="grid">

                            <div className="field full">
                                <label htmlFor="prix">Prix (DH)</label>

                                <input
                                    id="prix"
                                    type="number"
                                    min="0"
                                    value={prix}
                                    onChange={(e) => setprix(e.target.value)}
                                    placeholder="Ex : 500"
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
                                : "Ajouter le clavier"}
                        </button>

                    </form>

                </main>

            </div>
        </div>
    );
}
