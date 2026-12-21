
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const api = "http://127.0.0.1:8000";

export default function Upt() {

    const navigate = useNavigate();

    const [data, setData] = useState({
        pcfix: [],
        pcpottable: [],
        ecran: [],
        clavier: [],
        souris: [],
        accesiore: []
    });

    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");

    // Récupérer les données
    const getArray = (result) => {
        if (Array.isArray(result)) return result;
        if (Array.isArray(result?.data)) return result.data;
        return [];
    };

    // Charger les images
    const getImage = (image) => {
        if (!image) return "";

        if (image.startsWith("http")) return image;

        return `${api}/storage/${image.replace(/^\/?(storage\/)?/, "")}`;
    };

    useEffect(() => {

        const fetchData = async () => {

            const urls = [
                `${api}/api/homme`,
                `${api}/api/addpcpo`,
                `${api}/api/souri`,
                `${api}/api/add`,
                `${api}/api/ecran`,
                `${api}/api/af`
            ];

            try {

                const responses = await Promise.allSettled(
                    urls.map(url => fetch(url))
                );

                const results = await Promise.all(
                    responses.map(async (response, index) => {

                        if (response.status === "rejected") {
                            console.error(urls[index], response.reason);
                            return [];
                        }

                        if (!response.value.ok) {
                            console.error(
                                urls[index],
                                response.value.status
                            );
                            return [];
                        }

                        const json = await response.value.json();

                        console.log(urls[index], json);

                        return getArray(json);
                    })
                );

                setData({
                    pcfix: results[0],
                    pcpottable: results[1],
                    souris: results[2],
                    clavier: results[3],
                    ecran: results[4],
                    accesiore: results[5]
                });

            } catch (error) {
                setErr(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

    }, []);

    // Afficher les informations
    const afficherInformations = (produit) => {

        return Object.entries(produit).map(([key, value]) => {

            if (key === "image" || key === "imag") {
                return (
                    <div key={key}>
                        <p><strong>Image :</strong></p>

                        {value && (
                            <img
                                src={getImage(value)}
                                alt="Produit"
                                width="150"
                                onError={(e) => {
                                    e.target.style.display = "none";
                                }}
                            />
                        )}
                    </div>
                );
            }

            return (
                <p key={key}>
                    <strong>{key} :</strong>{" "}
                    {typeof value === "object"
                        ? JSON.stringify(value)
                        : String(value ?? "")}
                </p>
            );
        });
    };

    // Afficher chaque catégorie
    const afficherCategorie = (titre, produits, route) => {

        return (
            <section style={{
                marginBottom: "30px",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px"
            }}>

                <h2>{titre}</h2>

                {produits.length === 0 ? (
                    <p>Aucun produit disponible.</p>
                ) : (

                    produits.map((item) => (

                        <div
                            key={item.id}
                            style={{
                                padding: "15px",
                                marginBottom: "15px",
                                border: "1px solid #ccc",
                                borderRadius: "8px"
                            }}
                        >

                            <h3>Produit ID : {item.id}</h3>

                            {afficherInformations(item)}

                            <button
                                type="button"
                                onClick={() => {
                                    navigate(`/${route}/${item.id}`);
                                }}
                                style={{
                                    padding: "10px 20px",
                                    backgroundColor: "#2563eb",
                                    color: "white",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: "pointer"
                                }}
                            >
                                Modifier
                            </button>

                        </div>

                    ))

                )}

            </section>
        );
    };

    if (loading) return <h2>Chargement...</h2>;

    if (err) return <h2>Erreur : {err}</h2>;

    return (

        <div style={{ padding: "20px" }}>

            <h1>Gestion des produits - PC MARKET</h1>

            {afficherCategorie(
                "PC Fixe",
                data.pcfix,
                "updatepc"
            )}

            {afficherCategorie(
                "PC Portable",
                data.pcpottable,
                "updateportable"
            )}

            {afficherCategorie(
                "Souris",
                data.souris,
                "updatesouris"
            )}

            {afficherCategorie(
                "Clavier",
                data.clavier,
                "updateclavier"
            )}

            {afficherCategorie(
                "Ecran",
                data.ecran,
                "updateecran"
            )}

            {afficherCategorie(
                "Accessoires",
                data.accesiore,
                "updateaccessoire"
            )}

        </div>
    );
}
