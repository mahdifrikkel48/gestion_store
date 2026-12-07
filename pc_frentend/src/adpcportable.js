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

    let [loading, setloading] = useState(false);
    let [message, setmessage] = useState(null); // { type: "success" | "error", text }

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
    };

    let pc = (e) => {
        e.preventDefault();
        setloading(true);
        setmessage(null);

        fetch("http://127.0.0.1:8000/api/addpcpo", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify({
                nom: nom,
                cpu: cpu,
                gpu: gpu,
                ram: ram,
                ssd: ssd,
                ecran: ecran,
                batries: batries,
                prix: prix,
                discription: discription,
            }),
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Erreur HTTP: " + res.status);
                }
                return res.json();
            })
            .then((data) => {
                console.log(data);
                setmessage({ type: "success", text: "PC ajouté avec succès !" });
                reset();
            })
            .catch((err) => {
                console.log(err);
                setmessage({ type: "error", text: "Erreur lors de l'ajout du PC" });
            })
            .finally(() => setloading(false));
    };

    return (
        <div className="page">
            <div className="shell">
                {/* ===== Sidebar (tabta) ===== */}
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
                        <h2>Ajouter un PC</h2>
                        <p>
                            Renseignez les informations de votre ordinateur
                            pour publier votre annonce.
                        </p>
                    </div>

                    <form onSubmit={pc}>
                        {/* --- Informations générales --- */}
                        <div className="section-title">Informations générales</div>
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

                        <button type="submit" className="btn" disabled={loading}>
                            {loading ? "Envoi en cours..." : "Publier l'annonce"}
                        </button>
                    </form>
                </main>
            </div>
        </div>
    );
}