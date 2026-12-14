
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./icon.jpeg";

export default function Addpc() {
    let [title, settitle] = useState("");
    let [prise, setprise] = useState("");
    let [discription, setdiscription] = useState("");
    let [cpu, setcpu] = useState("");
    let [gpu, setgpu] = useState("");
    let [ram, setram] = useState("");
    let [rom, setrom] = useState("");
    let [psu, setpsu] = useState("");
    let [cartemere, setcartemere] = useState("");
    let [biotier, setbiotier] = useState("");
    let [image, setimage] = useState(null);

    let [loading, setloading] = useState(false);
    let [message, setmessage] = useState(null);

    let reset = () => {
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
        setimage(null);

        document.getElementById("image").value = "";
    };

    let add = (e) => {
        e.preventDefault();

        if (!image) {
            setmessage({
                type: "error",
                text: "Veuillez choisir une image."
            });
            return;
        }

        setloading(true);
        setmessage(null);

        let formData = new FormData();

        formData.append("title", title);
        formData.append("prise", prise);
        formData.append("discription", discription);
        formData.append("cpu", cpu);
        formData.append("gpu", gpu);
        formData.append("ram", ram);
        formData.append("rom", rom);
        formData.append("psu", psu);
        formData.append("cartemere", cartemere);
        formData.append("biotier", biotier);
        formData.append("image", image);

        fetch("http://127.0.0.1:8000/api/addpc", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Authorization": "Bearer " + localStorage.getItem("token"),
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
                    text: "PC ajouté avec succès !"
                });

                reset();
            })
            .catch((err) => {
                console.log(err);

                setmessage({
                    type: "error",
                    text: "Erreur lors de l'ajout du PC"
                });
            })
            .finally(() => setloading(false));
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

                {/* Formulaire */}
                <main className="form">

                    <Link to="/AdminChoix" className="back">
                        ← Retour
                    </Link>

                    <div className="form-head">
                        <h2>Ajouter un PC fixe</h2>
                        <p>
                            Renseignez les caractéristiques de votre ordinateur
                            pour publier votre annonce.
                        </p>
                    </div>

                    <form onSubmit={add}>

                        {/* Informations générales */}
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
                                    placeholder="Ex : PC Gaming Ryzen 5"
                                    required
                                />
                            </div>

                            <div className="field full">
                                <label>Image du PC</label>
                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setimage(e.target.files[0])}
                                    required
                                />
                            </div>

                            <div className="field full">
                                <label>Description</label>
                                <textarea
                                    rows="4"
                                    value={discription}
                                    onChange={(e) => setdiscription(e.target.value)}
                                    placeholder="Décrivez votre PC..."
                                />
                            </div>

                            <div className="field full">
                                <label>Prix (DH)</label>
                                <input
                                    type="number"
                                    min="0"
                                    value={prise}
                                    onChange={(e) => setprise(e.target.value)}
                                    placeholder="Ex : 6500"
                                    required
                                />
                            </div>

                        </div>

                        {/* Configuration */}
                        <div className="section-title">
                            Configuration
                        </div>

                        <div className="grid">

                            <div className="field">
                                <label>Processeur (CPU)</label>
                                <input
                                    type="text"
                                    value={cpu}
                                    onChange={(e) => setcpu(e.target.value)}
                                    placeholder="Ex : Ryzen 5 5600"
                                />
                            </div>

                            <div className="field">
                                <label>Carte graphique (GPU)</label>
                                <input
                                    type="text"
                                    value={gpu}
                                    onChange={(e) => setgpu(e.target.value)}
                                    placeholder="Ex : RTX 3060"
                                />
                            </div>

                            <div className="field">
                                <label>RAM</label>
                                <input
                                    type="text"
                                    value={ram}
                                    onChange={(e) => setram(e.target.value)}
                                    placeholder="Ex : 16 Go DDR4"
                                />
                            </div>

                            <div className="field">
                                <label>Stockage</label>
                                <input
                                    type="text"
                                    value={rom}
                                    onChange={(e) => setrom(e.target.value)}
                                    placeholder="Ex : 512 Go SSD"
                                />
                            </div>

                            <div className="field">
                                <label>Alimentation (PSU)</label>
                                <input
                                    type="text"
                                    value={psu}
                                    onChange={(e) => setpsu(e.target.value)}
                                    placeholder="Ex : 700W Bronze"
                                />
                            </div>

                            <div className="field">
                                <label>Carte mère</label>
                                <input
                                    type="text"
                                    value={cartemere}
                                    onChange={(e) => setcartemere(e.target.value)}
                                    placeholder="Ex : ASUS B450"
                                />
                            </div>

                            <div className="field full">
                                <label>Boîtier (Case)</label>
                                <input
                                    type="text"
                                    value={biotier}
                                    onChange={(e) => setbiotier(e.target.value)}
                                    placeholder="Ex : Gaming RGB"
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

                        <button
                            type="submit"
                            className="btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Envoi en cours..."
                                : "Publier l'annonce"}
                        </button>

                    </form>
                </main>

            </div>
        </div>
    );
}
