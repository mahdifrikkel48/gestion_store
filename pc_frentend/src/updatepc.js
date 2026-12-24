
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./updatacc.css";

const API = "http://127.0.0.1:8000";

const emptyPc = {
    title: "",
    prise: "",
    discription: "",
    cpu: "",
    gpu: "",
    ram: "",
    rom: "",
    psu: "",
    cartemere: "",
    biotier: ""
};

// Build the image URL returned by Laravel
const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
        return image;
    }

    const cleanPath = image
        .replace(/^\/+/, "")
        .replace(/^storage\//, "");

    return `${API}/storage/${cleanPath}`;
};

export default function UpdatePc() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [pc, setPc] = useState(emptyPc);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Load PC information
    useEffect(() => {
        const getPc = async () => {
            try {
                const response = await fetch(`${API}/api/homme`);

                if (!response.ok) {
                    throw new Error("Erreur lors du chargement des PC");
                }

                const data = await response.json();

                const produit = data.find(
                    (item) => Number(item.id) === Number(id)
                );

                if (!produit) {
                    alert("PC introuvable !");
                    navigate("/admin");
                    return;
                }

                setPc({
                    title: produit.title || "",
                    prise: produit.prise || "",
                    discription: produit.discription || "",
                    cpu: produit.cpu || "",
                    gpu: produit.gpu || "",
                    ram: produit.ram || "",
                    rom: produit.rom || "",
                    psu: produit.psu || "",
                    cartemere: produit.cartemere || "",
                    biotier: produit.biotier || ""
                });

                setImagePreview(getImageUrl(produit.image));

            } catch (error) {
                console.error(error);
                alert("Impossible de charger les informations du PC.");
            } finally {
                setLoading(false);
            }
        };

        getPc();
    }, [id, navigate]);

    // Update text fields
    const handleChange = (e) => {
        const { name, value } = e.target;

        setPc((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Select a new image
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Choisissez un fichier image valide.");
            e.target.value = "";
            return;
        }

        if (file.size > 3 * 1024 * 1024) {
            alert("L'image ne doit pas dépasser 3 MB.");
            e.target.value = "";
            return;
        }

        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // Submit updated PC
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);

        try {
            const formData = new FormData();

            Object.entries(pc).forEach(([key, value]) => {
                formData.append(key, value ?? "");
            });

            // Send image only if the user selected a new one
            if (imageFile) {
                formData.append("image", imageFile);
            }

            // Laravel reads this as a PUT request
            formData.append("_method", "PUT");

            const response = await fetch(
                `${API}/api/update/${id}`,
                {
                    method: "POST",
                    headers: {
                        Accept: "application/json"
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                console.error(data);

                if (data.errors) {
                    const messages = Object.values(data.errors)
                        .flat()
                        .join("\n");

                    alert(messages);
                } else {
                    alert(data.message || "Erreur lors de la modification.");
                }

                return;
            }

            alert("PC modifié avec succès !");
            navigate("/admin");

        } catch (error) {
            console.error(error);
            alert("Erreur de connexion avec le serveur.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="update-loading">Chargement...</div>;
    }

    return (
        <div className="update-pc-page">
            <div className="update-pc-container">

                <div className="update-header">
                    <span className="update-tag">PC MARKET</span>
                    <h2>Modifier un PC</h2>
                    <p>Modifiez les informations et la photo de votre ordinateur.</p>
                </div>

                <form onSubmit={handleSubmit} className="update-pc-form">

                    <div className="update-image-section">
                        <h3>Image du PC</h3>

                        <div className="update-image-preview">
                            {imagePreview ? (
                                <img
                                    src={imagePreview}
                                    alt="Aperçu du PC"
                                />
                            ) : (
                                <div className="no-image">
                                    Aucune image disponible
                                </div>
                            )}
                        </div>

                        <label className="update-image-label">
                            <span>Choisir une nouvelle image</span>
                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={handleImageChange}
                            />
                        </label>

                        <small>
                            Formats acceptés : JPG, PNG, WEBP — Maximum 3 MB.
                        </small>

                        {imageFile && (
                            <p className="selected-image-name">
                                {imageFile.name}
                            </p>
                        )}
                    </div>

                    <div className="update-fields-grid">

                        <div className="update-field">
                            <label>Titre</label>
                            <input
                                type="text"
                                name="title"
                                value={pc.title}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>Prix (DH)</label>
                            <input
                                type="number"
                                name="prise"
                                value={pc.prise}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field full-width">
                            <label>Description</label>
                            <textarea
                                name="discription"
                                value={pc.discription}
                                onChange={handleChange}
                                rows="4"
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>CPU</label>
                            <input
                                type="text"
                                name="cpu"
                                value={pc.cpu}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>GPU</label>
                            <input
                                type="text"
                                name="gpu"
                                value={pc.gpu}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>RAM</label>
                            <input
                                type="text"
                                name="ram"
                                value={pc.ram}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>ROM</label>
                            <input
                                type="text"
                                name="rom"
                                value={pc.rom}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>PSU</label>
                            <input
                                type="text"
                                name="psu"
                                value={pc.psu}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>Carte mère</label>
                            <input
                                type="text"
                                name="cartemere"
                                value={pc.cartemere}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="update-field">
                            <label>Boîtier</label>
                            <input
                                type="text"
                                name="biotier"
                                value={pc.biotier}
                                onChange={handleChange}
                                required
                            />
                        </div>

                    </div>

                    <div className="update-actions">
                        <button
                            type="button"
                            className="update-cancel-btn"
                            onClick={() => navigate("/admin")}
                        >
                            Annuler
                        </button>

                        <button
                            type="submit"
                            className="update-submit-btn"
                            disabled={saving}
                        >
                            {saving ? "Modification..." : "Enregistrer les modifications"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}
