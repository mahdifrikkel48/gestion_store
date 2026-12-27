import { useEffect, useState } from "react"
import "./Delete.css"

let api="http://127.0.0.1:8000"
export default function Delete(){
    let [pc, setpc]=useState([])
    let [pcpo ,setpcpo]=useState([])
    let [ecran ,setecran]=useState([])
    let [clavier ,setclavier]=useState([])
    let [souris ,setsouris]=useState([])
    let [acc ,setacc]=useState([])
    let [loding ,setloding]=useState(false)
    let [filtre ,setfiltre]=useState("tous")
    let [recherche ,setrecherche]=useState("")
let afficherpc = async()=>{
    try{
        setloding(true)
        let response = await fetch(`http://127.0.0.1:8000/api/homme`)
        if(!response.ok){
           
            throw new Error("erreur affichege")
        }
        let data =await response.json()
        setpc(data)
    }catch(error){
        console.log(error.message)
        
    }finally{
        setloding(false)
    }
};
let suprimPC=async(id)=>{
    if(!window.confirm("voulez-vous suprimer ce pc ")){
        return
    }
    try{
        let response=await fetch(`${api}/api/deletepc/${id}`,{
            method:"DELETE",
            headers:{
                "Accept":"application/json",
                "authorisation":`bearer ${localStorage.getItem("token")}`
            }
        });
        let data=await response.json();
        if(!response.ok){
            throw new Error(data.message ||"erreur suppression")
        }
        setpc(prev=>prev.filter(pc=>pc.id !==id))
        alert("pc supprimer avec succes")
    }catch(error){
        console.log(error)
        alert(error.message)
    }
}
let afficherpcpo=async()=>{
     try{
        setloding(true)
        let response = await fetch(`http://127.0.0.1:8000/api/addpcpo`)
        if(!response.ok){
           
            throw new Error("erreur affichege")
        }
        let data =await response.json()
        setpcpo(data)
    }catch(error){
        console.log(error.message)
        
    }finally{
        setloding(false)
    }
};
let afficherecran=async()=>{
    try{
        setloding(true)
        let response= await fetch(`${api}/api/ecran`)
        if(!response.ok){
            throw new Error("ereur affichage")
        }
        let data =await response.json()
        setecran(data)
    }catch(error){
        console.log(error.message)
    }finally{
        setloding(false)
    }
}
let afficherclavier=async()=>{
    try{
        setloding(true)
        let response = await fetch(`${api}/api/add`)
        if(!response.ok){
            throw new Error("erreur de affichage")
        }
        let data = await response.json()
        setclavier(data)
    }catch(err){
        console.log(err.message)
    }finally{
        setloding(false)
    }
}
let affichersouris=async()=>{
    try{
        setloding(true)
        let response= await fetch(`${api}/api/souri`)
        if(!response .ok){
            throw new Error ("erreur de affichage")
        }
        let data=await  response.json()
        setsouris(data)
    
    }catch(err){
        console.log(err)
    } finally{
        setloding(false)
    }
}
let afficheraccesiore=async()=>{
    try{
        setloding(true)
        let response=await fetch(`${api}/api/af`)
        if(!response.ok){
            throw new Error("erreur de affichage")
        }
        let data =await response.json()
        setacc(data)
    }catch(err){
        console.log(err)
    }finally{
        setloding(false)
    }
}
let suprimPCpo=async(id)=>{
    if(!window.confirm("voulez-vous suprimer ce pc ")){
        return
    }
    try{
        let response=await fetch(`${api}/api/deletepcpo/${id}`,{
            method:"DELETE",
            headers:{
                "Accept":"application/json",
                "authorisation":`bearer ${localStorage.getItem("token")}`
            }
        });
        let data=await response.json();
        if(!response.ok){
            throw new Error(data.message ||"erreur suppression")
        }
        setpcpo(prev=>prev.filter(pcpo=>pcpo.id !==id))
        alert("pc supprimer avec succes")
    }catch(error){
        console.log(error)
        alert(error.message)
    }
}
let suprimeclavier=async(id)=>{
    if(!window.confirm("vous voullez suprimmer cette claveir")){
        return
    }try{
        let response=await fetch(`${api}/api/deleteclavier/${id}`,{
            method:"DELETE",
            headers:{
                "acccept":"application/json",
                "authorisation":`Bearer ${localStorage.getItem("token")}`
            }

        });
        let data =await response.json();
        if(!response.ok){
            throw new Error(data.message ||"erreur suppresion")
        }
        setclavier(prev=>prev.filter(clavier=>clavier.id !==id))
        alert("pc suprimer avec succese")
    }catch(error){
        console.log(error)
        alert(error.message)
    }
}
let suprimerecran = async(id)=>{
    if(!window.confirm("voulez-vous suprimer cette ecran")){
        return
    }
    try{
        let response=await fetch(`${api}/api/deleteecran/${id}`,{
            method:"DELETE",
            headers:{
                "accept":"application/json",
                "authorisation":`Bearer ${localStorage.getItem("token")}`
            }
        });
        let data = await response.json();
        if(!response.ok){
            throw new Error(data.message ||"errer suppression")
        }
        setecran(prev=>prev.filter(ecran=>ecran.id !==id))
        alert("ecran suprimmer  avec succes")
    }catch(error){
        console.log(error)
        alert(error.message)
    }
}
let suprimesouris =async(id)=>{
    if(!window.confirm("vous voulez de suprimer cette souris")){
        return
    }
    try{
        let response = await fetch(`${api}/api/deletesouris/${id}`,{
            method:"DELETE",
            headers:{
                "Accept": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        let data= await response.json()
        if(!response.ok){
            throw new Error(data.message ||"errer du sprimer")
        }setsouris(prev=>prev.filter(souris=>souris.id !==id))
        alert("souris suprmmer evec succece")
        
    }catch(err){
        console.log(err)
        alert(err.message)
    }
}
let suprimeracc=async(id)=>{
    if(!window.confirm("vous voulez suprimmer cette acceciore")){
        return
    }
    try{
        let response= await fetch(`${api}/api/deleteacc/${id}`, {
            method:"DELETE",
            headers:{
                "Accept": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        });
        let data= await response.json()
        if(!response.ok){
            throw new Error(data.message || "erreur de suprime")
        }setacc(prev=>prev.filter(acc=>acc.id !==id))
        alert ("souris suprimer avec succese")
    }catch(err){
        console.log(err)
        alert(err.message)
    }
}

useEffect(()=>{
    afficherpc();
    afficherpcpo();
    afficherecran();
    afficherclavier();
    afficheraccesiore();
    affichersouris();
},[])
// recherche f ga3 les champs dyal produit
let filtrer=(liste)=>{
    let mot=recherche.trim().toLowerCase()
    return liste.filter(p=>
        [p.title,p.type,p.titre,p.name,p.marque,p.model,p.cpu,p.gpu,p.taille,p.discription,p.prise,p.prix]
        .some(v=>String(v ?? "").toLowerCase().includes(mot))
    )
}
let categories=[
    {cle:"pc",icone:"🖥️",nom:"PC",liste:filtrer(pc)},
    {cle:"pcpo",icone:"💻",nom:"PC portables",liste:filtrer(pcpo)},
    {cle:"ecran",icone:"📺",nom:"Écrans",liste:filtrer(ecran)},
    {cle:"clavier",icone:"⌨️",nom:"Claviers",liste:filtrer(clavier)},
    {cle:"souris",icone:"🖱️",nom:"Souris",liste:filtrer(souris)},
    {cle:"acc",icone:"🎧",nom:"Accessoires",liste:filtrer(acc)},
]
let total=categories
    .filter(c=>filtre==="tous" || c.cle===filtre)
    .reduce((somme,c)=>somme+c.liste.length,0)

return(
    <div className="upt-page">
        <div className="upt-shell">
            <aside className="upt-sidebar">
                <div className="upt-logo"><span>PC</span><strong>STORE</strong></div>
                <div className="upt-side-content">
                    <span className="upt-side-label">ADMINISTRATION</span>
                    <h1>Gestion des PC</h1>
                    <p>Consultez et supprimez les produits de votre boutique.</p>
                    <ul>
                        <li>PC et PC portables</li>
                        <li>Écrans et claviers</li>
                        <li>Souris et accessoires</li>
                    </ul>
                </div>
                <div className="upt-sidebar-footer"><div className="upt-online-dot"></div>ESPACE ADMIN</div>
            </aside>

            <main className="upt-main">
                <div className="upt-topbar">
                    <span className="upt-breadcrumb">Admin / Suppression</span>
                </div>
                <div className="upt-heading">
                    <span className="upt-tag">CATALOGUE</span>
                    <h2>Supprimer un produit</h2>
                    <p>Choisissez le produit que vous voulez supprimer.</p>
                    {loding && <p>chargement...</p>}
                </div>

                <div className="upt-controls">
                    <div className="upt-search-section">
                        <div className="upt-search">
                            <span>⌕</span>
                            <input type="text" placeholder="Rechercher un produit..." value={recherche} onChange={e=>setrecherche(e.target.value)} />
                            {recherche && <button type="button" onClick={()=>setrecherche("")}>✕</button>}
                        </div>
                    </div>
                    <div className="upt-filter-heading">
                        <h3>Catégories</h3>
                        <button type="button" className="upt-reset-btn" onClick={()=>{setfiltre("tous");setrecherche("")}}>Réinitialiser</button>
                    </div>
                    <div className="upt-category-filters">
                        <button type="button" className={`upt-filter-chip ${filtre==="tous" ? "active" : ""}`} onClick={()=>setfiltre("tous")}>
                            Tous <span>{categories.reduce((somme,c)=>somme+c.liste.length,0)}</span>
                        </button>
                        {categories.map(c=>(
                            <button type="button" key={c.cle} className={`upt-filter-chip ${filtre===c.cle ? "active" : ""}`} onClick={()=>setfiltre(c.cle)}>
                                {c.icone} {c.nom} <span>{c.liste.length}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {!loding && total===0 && (
                    <div className="upt-empty upt-empty-main"><span>🔍</span><p>aucun produit trouvé</p></div>
                )}

                {(filtre==="tous" || filtre==="pc") && filtrer(pc).length>0 && (
                    <section className="upt-category">
                        <div className="upt-category-header">
                            <div className="upt-category-title">
                                <div className="upt-category-icon">🖥️</div>
                                <div><h2>PC</h2></div>
                            </div>
                            <span className="upt-count">{filtrer(pc).length} produit(s)</span>
                        </div>
                        <div className="upt-products">
                            {filtrer(pc).map((pc)=>(
                                <div className="upt-product" key={pc.id}>
                                    <div className="upt-product-top">
                                        <span className="upt-product-id">ID #{pc.id}</span>
                                    </div>
                                    <div className="upt-image-block">
                                        <img src={`${api}/storage/${pc.image}`} alt={pc.title} />
                                    </div>
                                    <div className="upt-product-content">
                                        <div className="upt-product-heading">
                                            <h3>{pc.title}</h3>
                                            <span className="upt-product-price">{pc.prise}</span>
                                        </div>
                                        <div className="upt-info"><span>CPU</span><strong>{pc.cpu}</strong></div>
                                        <div className="upt-info"><span>GPU</span><strong>{pc.gpu}</strong></div>
                                    </div>
                                    <div className="upt-product-footer">
                                        <button className="upt-edit-btn upt-delete-btn" onClick={()=>suprimPC(pc.id)}>supprimer</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(filtre==="tous" || filtre==="pcpo") && filtrer(pcpo).length>0 && (
                    <section className="upt-category">
                        <div className="upt-category-header">
                            <div className="upt-category-title">
                                <div className="upt-category-icon">💻</div>
                                <div><h2>PC portables</h2></div>
                            </div>
                            <span className="upt-count">{filtrer(pcpo).length} produit(s)</span>
                        </div>
                        <div className="upt-products">
                            {filtrer(pcpo).map((pc)=>(
                                <div className="upt-product" key={pc.id}>
                                    <div className="upt-product-top">
                                        <span className="upt-product-id">ID #{pc.id}</span>
                                    </div>
                                    <div className="upt-image-block">
                                        <img src={`${api}/storage/${pc.image}`} alt={pc.title} />
                                    </div>
                                    <div className="upt-product-content">
                                        <div className="upt-product-heading">
                                            <h3>{pc.title}</h3>
                                            <span className="upt-product-price">{pc.prise}</span>
                                        </div>
                                        <div className="upt-info"><span>CPU</span><strong>{pc.cpu}</strong></div>
                                        <div className="upt-info"><span>GPU</span><strong>{pc.gpu}</strong></div>
                                    </div>
                                    <div className="upt-product-footer">
                                        <button className="upt-edit-btn upt-delete-btn" onClick={()=>suprimPCpo(pc.id)}>supprimer</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(filtre==="tous" || filtre==="ecran") && filtrer(ecran).length>0 && (
                    <section className="upt-category">
                        <div className="upt-category-header">
                            <div className="upt-category-title">
                                <div className="upt-category-icon">📺</div>
                                <div><h2>Écrans</h2></div>
                            </div>
                            <span className="upt-count">{filtrer(ecran).length} produit(s)</span>
                        </div>
                        <div className="upt-products">
                            {filtrer(ecran).map((pc)=>(
                                <div className="upt-product" key={pc.id}>
                                    <div className="upt-product-top">
                                        <span className="upt-product-id">ID #{pc.id}</span>
                                    </div>
                                    <div className="upt-image-block">
                                        <img src={`${api}/storage/${pc.image}`} alt={pc.title} />
                                    </div>
                                    <div className="upt-product-content">
                                        <div className="upt-product-heading">
                                            <h3>{pc.title}</h3>
                                            <span className="upt-product-price">{pc.prix}</span>
                                        </div>
                                        <div className="upt-info"><span>Marque</span><strong>{pc.marque}</strong></div>
                                        <div className="upt-info"><span>Modèle</span><strong>{pc.model}</strong></div>
                                    </div>
                                    <div className="upt-product-footer">
                                        <button className="upt-edit-btn upt-delete-btn" onClick={()=>suprimerecran(pc.id)}>supprimer</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(filtre==="tous" || filtre==="clavier") && filtrer(clavier).length>0 && (
                    <section className="upt-category">
                        <div className="upt-category-header">
                            <div className="upt-category-title">
                                <div className="upt-category-icon">⌨️</div>
                                <div><h2>Claviers</h2></div>
                            </div>
                            <span className="upt-count">{filtrer(clavier).length} produit(s)</span>
                        </div>
                        <div className="upt-products">
                            {filtrer(clavier).map((pc)=>(
                                <div className="upt-product" key={pc.id}>
                                    <div className="upt-product-top">
                                        <span className="upt-product-id">ID #{pc.id}</span>
                                    </div>
                                    <div className="upt-image-block">
                                        <img src={`${api}/storage/${pc.image}`} alt={pc.type} />
                                    </div>
                                    <div className="upt-product-content">
                                        <div className="upt-product-heading">
                                            <h3>{pc.type}</h3>
                                            <span className="upt-product-price">{pc.prix}</span>
                                        </div>
                                        <div className="upt-info"><span>Taille</span><strong>{pc.taille}</strong></div>
                                        <div className="upt-info"><span>Titre</span><strong>{pc.titre}</strong></div>
                                    </div>
                                    <div className="upt-product-footer">
                                        <button className="upt-edit-btn upt-delete-btn" onClick={()=>suprimeclavier(pc.id)}>supprimer</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(filtre==="tous" || filtre==="souris") && filtrer(souris).length>0 && (
                    <section className="upt-category">
                        <div className="upt-category-header">
                            <div className="upt-category-title">
                                <div className="upt-category-icon">🖱️</div>
                                <div><h2>Souris</h2></div>
                            </div>
                            <span className="upt-count">{filtrer(souris).length} produit(s)</span>
                        </div>
                        <div className="upt-products">
                            {filtrer(souris).map((pc)=>(
                                <div className="upt-product" key={pc.id}>
                                    <div className="upt-product-top">
                                        <span className="upt-product-id">ID #{pc.id}</span>
                                    </div>
                                    <div className="upt-image-block">
                                        <img src={`${api}/storage/${pc.image}`} alt={pc.name} />
                                    </div>
                                    <div className="upt-product-content">
                                        <div className="upt-product-heading">
                                            <h3>{pc.name}</h3>
                                            <span className="upt-product-price">{pc.prix}</span>
                                        </div>
                                        <div className="upt-info"><span>Description</span><strong>{pc.discription}</strong></div>
                                    </div>
                                    <div className="upt-product-footer">
                                        <button className="upt-edit-btn upt-delete-btn" onClick={()=>suprimesouris(pc.id)}>supprimer</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {(filtre==="tous" || filtre==="acc") && filtrer(acc).length>0 && (
                    <section className="upt-category">
                        <div className="upt-category-header">
                            <div className="upt-category-title">
                                <div className="upt-category-icon">🎧</div>
                                <div><h2>Accessoires</h2></div>
                            </div>
                            <span className="upt-count">{filtrer(acc).length} produit(s)</span>
                        </div>
                        <div className="upt-products">
                            {filtrer(acc).map((pc)=>(
                                <div className="upt-product" key={pc.id}>
                                    <div className="upt-product-top">
                                        <span className="upt-product-id">ID #{pc.id}</span>
                                    </div>
                                    <div className="upt-image-block">
                                        <img src={`${api}/storage/${pc.image}`} alt={pc.name} />
                                    </div>
                                    <div className="upt-product-content">
                                        <div className="upt-product-heading">
                                            <h3>{pc.name}</h3>
                                            <span className="upt-product-price">{pc.prix}</span>
                                        </div>
                                        <div className="upt-info"><span>Description</span><strong>{pc.discription}</strong></div>
                                    </div>
                                    <div className="upt-product-footer">
                                        <button className="upt-edit-btn upt-delete-btn" onClick={()=>suprimeracc(pc.id)}>supprimer</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <footer className="upt-footer">PC STORE - Administration</footer>
            </main>
        </div>
    </div>
)
}