
import { useState } from "react";
import logo from "./icon.jpeg";

export default function Addpcpo() {
    let [nom, setnom] = useState("");
    let [cpu, setcpu] = useState("");
    let [gpu, setgpu] = useState("");
    let [ram, setram] = useState("");
    let [ssd, setssd] = useState("");
    let [ecran, setecran] = useState("");
    let [prix, setprix] = useState("");
    let [discription, setdiscription] = useState("");
    let [batries, setbatries] = useState("");
    let [image, setimage] = useState(null);

    let [loading, setloading] = useState(false);
    let [message, setmessage] = useState(null);

    let reset = () => {
        setnom("");
        setcpu("");
        setgpu("");
        setram("");
        setssd("");
        setecran("");
        setprix("");
        setdiscription("");
        setbatries("");
        setimage(null);
        document.getElementById("image").value = "";
    };

    let pc = (e) => {
        e.preventDefault();
        setloading(true);
        setmessage(null);

        let formData = new FormData();

        formData.append("nom", nom);
        formData.append("cpu", cpu);
        formData.append("gpu", gpu);
        formData.append("ram", ram);
        formData.append("ssd", ssd);
        formData.append("ecran", ecran);
        formData.append("batries", batries);
        formData.append("prix", prix);
        formData.append("discription", discription);
        formData.append("image", image);

        fetch("http://127.0.0.1:8000/api/addpcpo", {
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

                {/* ===== Formulaire ===== */}
                <main className="form">
                    <a href="/AdminChoix" className="back">← Retour</a>

                    <div className="form-head">
                        <h2>Ajouter un PC portable</h2>
                        <p>
                            Renseignez les informations de votre ordinateur
                            pour publier votre annonce.
                        </p>
                    </div>

                    <form onSubmit={pc}>

                        {/* --- Informations générales --- */}
                        <div className="section-title">
                            Informations générales
                        </div>

                        <div className="grid">
                            <div className="field full">
                                <label htmlFor="nom">Nom du PC</label>
                                <input
                                    id="nom"
                                    type="text"
                                    value={nom}
                                    onChange={(e) => setnom(e.target.value)}
                                    placeholder="Ex : Lenovo Legion 5"
                                    required
                                />
                            </div>

                            {/* Image */}
                            <div className="field full">
                                <label htmlFor="image">Image du PC portable</label>
                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setimage(e.target.files[0])}
                                    required
                                />
                            </div>

                            <div className="field full">
                                <label htmlFor="discription">Description</label>
                                <textarea
                                    id="discription"
                                    value={discription}
                                    onChange={(e) => setdiscription(e.target.value)}
                                    placeholder="Décrivez l'état, les accessoires, la garantie..."
                                />
                            </div>
                        </div>

                        {/* --- Performances --- */}
                        <div className="section-title">Performances</div>

                        <div className="grid">
                            <div className="field">
                                <label htmlFor="cpu">Processeur (CPU)</label>
                                <input
                                    id="cpu"
                                    type="text"
                                    value={cpu}
                                    onChange={(e) => setcpu(e.target.value)}
                                    placeholder="Ex : Intel Core i7-12700H"
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="gpu">Carte graphique (GPU)</label>
                                <input
                                    id="gpu"
                                    type="text"
                                    value={gpu}
                                    onChange={(e) => setgpu(e.target.value)}
                                    placeholder="Ex : RTX 3060 6 Go"
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="ram">RAM</label>
                                <input
                                    id="ram"
                                    type="text"
                                    value={ram}
                                    onChange={(e) => setram(e.target.value)}
                                    placeholder="Ex : 16 Go DDR5"
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="ssd">Stockage</label>
                                <input
                                    id="ssd"
                                    type="text"
                                    value={ssd}
                                    onChange={(e) => setssd(e.target.value)}
                                    placeholder="Ex : 512 Go SSD NVMe"
                                />
                            </div>
                        </div>

                        {/* --- Écran & batterie --- */}
                        <div className="section-title">Écran et batterie</div>

                        <div className="grid">
                            <div className="field">
                                <label htmlFor="ecran">Écran</label>
                                <input
                                    id="ecran"
                                    type="text"
                                    value={ecran}
                                    onChange={(e) => setecran(e.target.value)}
                                    placeholder="Ex : 15.6″ Full HD 144 Hz"
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="batries">Batterie</label>
                                <input
                                    id="batries"
                                    type="text"
                                    value={batries}
                                    onChange={(e) => setbatries(e.target.value)}
                                    placeholder="Ex : 80 Wh"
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
                                    placeholder="Ex : 8500"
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
                            {loading ? "Envoi en cours..." : "Publier l'annonce"}
                        </button>

                    </form>
                </main>
            </div>
        </div>
    );
}
