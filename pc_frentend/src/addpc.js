import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./icon.jpeg";

export default function Addpc() {
  let [title, settitle] = useState('')
  let [prise, setprise] = useState('')
  let [discription, setdiscription] = useState('')
  let [cpu, setcpu] = useState('')
  let [gpu, setgpu] = useState('')
  let [ram, setram] = useState('')
  let [rom, setrom] = useState('')
  let [psu, setpsu] = useState('')
  let [cartemere, setcartemere] = useState('')
  let [biotier, setbiotier] = useState('')
  let [msg, setmsg] = useState('')

  let add = (e) => {
    e.preventDefault()
    setmsg('')
    fetch('http://127.0.0.1:8000/api/addpc', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token"),
      },
      body: JSON.stringify({ title, prise, discription, cpu, gpu, ram, rom, psu, cartemere, biotier })
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setmsg('PC tzad b naja7 ✓')
      })
      .catch((err) => {
        console.log(err)
        setmsg('Wa9e3 mouchkil, 3awd jreb')
      })
  }

  return (
    <div className="page">
      <div className="orb o1"></div>
      <div className="orb o2"></div>
      <div className="orb o3"></div>

      <div className="card shell">
        <aside className="side">
          <div className="logo-wrap">
            <img src={logo} alt="PCMarket - Only Original" className="logo" />
          </div>
          <div className="side-body">
            <h1>Vendez votre PC en quelques minutes</h1>
            <p>Remplissez les caractéristiques de votre machine et publiez votre annonce.</p>
            <ul>
              <li>Publication rapide</li>
              <li>Annonce claire et détaillée</li>
              <li>Visible par tous les acheteurs</li>
            </ul>
          </div>
        </aside>

        <form className="form" onSubmit={add}>
          <Link to="/admin" className="back">← Retour à l'espace admin</Link>

          <div className="form-head">
            <h2>Ajouter une annonce</h2>
            <p>Tous les champs sont importants pour l'acheteur.</p>
          </div>

          <div className="section-title">Informations générales</div>
          <div className="grid">
            <div className="field full">
              <label>Titre de l'annonce</label>
              <input type="text" value={title} onChange={(e) => settitle(e.target.value)} placeholder="saisire le titre de votre annonce" />
            </div>
            <div className="field full">
              <label>Prix</label>
              <input type="text" value={prise} onChange={(e) => setprise(e.target.value)} placeholder="saisire le prix de produit" />
            </div>
            <div className="field full">
              <label>Description</label>
              <textarea rows="4" value={discription} onChange={(e) => setdiscription(e.target.value)} placeholder="saisre discription de produit"></textarea>
            </div>
          </div>

          <div className="section-title">Configuration</div>
          <div className="grid">
            <div className="field">
              <label>CPU</label>
              <input type="text" value={cpu} onChange={(e) => setcpu(e.target.value)} placeholder="saisir cpu" />
            </div>
            <div className="field">
              <label>GPU</label>
              <input type="text" value={gpu} onChange={(e) => setgpu(e.target.value)} placeholder="saisire gpu" />
            </div>
            <div className="field">
              <label>RAM</label>
              <input type="text" value={ram} onChange={(e) => setram(e.target.value)} placeholder="saisre ram" />
            </div>
            <div className="field">
              <label>Stockage</label>
              <input type="text" value={rom} onChange={(e) => setrom(e.target.value)} placeholder="saisire votre storage" />
            </div>
            <div className="field">
              <label>PSU</label>
              <input type="text" value={psu} onChange={(e) => setpsu(e.target.value)} placeholder="saisire capaciter de psu" />
            </div>
            <div className="field">
              <label>Carte mère</label>
              <input type="text" value={cartemere} onChange={(e) => setcartemere(e.target.value)} placeholder="saisire carte_mere" />
            </div>
            <div className="field full">
              <label>Boîtier</label>
              <input type="text" value={biotier} onChange={(e) => setbiotier(e.target.value)} placeholder="saisire boitier" />
            </div>
          </div>

          <button type="submit" className="btn">Publier l'annonce</button>
          {msg && <p className="alert alert-success">{msg}</p>}
        </form>
      </div>
    </div>
  )
}