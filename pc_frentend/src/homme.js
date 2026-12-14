import { useEffect, useState } from "react";
import "./Afficher.css";

export default function Home() {
    let [info, setinfo] = useState([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/homme", {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        })
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                setinfo(data);
            })
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="shop">
           

            <header className="header">
                <h1>Ma Boutique</h1>
                <p>PC portables</p>
                <nav>
                    <a href="#boutique">Boutique</a>
                    <a href="#contact">Contact</a>
                </nav>
            </header>

            <main className="grid" id="boutique">
                {info.map((pc) => (
                    <article className="product" key={pc.id}>
                        <div className="product-media">
                            <img
                                src={`http://127.0.0.1:8000/storage/${pc.image}`}
                                alt={pc.title}
                            />
                            <button type="button">Ajouter au panier</button>
                        </div>
                        <h2>{pc.title}</h2>
                        <p className="specs">
                            {pc.cpu} / {pc.gpu} / {pc.ram} / {pc.rom}
                        </p>
                        <p className="price">{pc.prise} DH</p>
                    </article>
                ))}
            </main>

            <footer className="footer" id="contact">
                <p>© 2026 Ma Boutique</p>
            </footer>
        </div>
    );
}