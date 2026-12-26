import { useEffect, useState } from "react"

let api="http://127.0.0.1:8000"
export default function Delete(){
    let [pc, setpc]=useState([])
    let [pcpo ,setpcpo]=useState([])
    let [ecran ,setecran]=useState([])
    let [clavier ,setclavier]=useState([])
    let [loding ,setloding]=useState(false)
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
        setloding(true)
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

useEffect(()=>{
    afficherpc();
    afficherpcpo();
    afficherecran();
    afficherclavier();
},[])
return(
    <div>
        <h1>Gestion des PC</h1>
        {loding && <p>chargement...</p>}
        <div>
            {pc.map((pc)=>(
                <div key={pc.id}>
                    <h3>{pc.title}</h3>
                    <p>{pc.cpu}</p>
                    <p>{pc.gpu}</p>
                    <p>{pc.prise}</p>
                    <img src={`http://127.0.0.1:8000/storage/${pc.image}`} width="150px"></img>
                    <button onClick={()=>suprimPC(pc.id)}>supprimer</button>
                </div>
            ))}
        </div>
        <div>
            {pcpo.map((pc)=>(
                <div key={pc.id}>
                    <h3>{pc.title}</h3>
                    <p>{pc.cpu}</p>
                    <p>{pc.gpu}</p>
                    <p>{pc.prise}</p>
                    <img src={`http://127.0.0.1:8000/storage/${pc.image}`} width="150px"></img>
                    <button onClick={()=>suprimPCpo(pc.id)}>supprimer</button>
                </div>
            ))}
        </div>
        <div>
            {ecran.map((pc)=>(
                <div key={pc.id}>
                    <h3>{pc.title}</h3>
                    <p>{pc.marque}</p>
                    <p>{pc.model}</p>
                    <p>{pc.prix}</p>
                    <img src={`http://127.0.0.1:8000/storage/${pc.image}`} width="150px"></img>
                    <button onClick={()=>suprimerecran(pc.id)}>supprimer</button>
                </div>
            ))}
        </div>
         <div>
            {clavier.map((pc)=>(
                <div key={pc.id}>
                    <h3>{pc.type}</h3>
                    <p>{pc.taille}</p>
                    <p>{pc.titre}</p>
                    <p>{pc.prix}</p>
                    <img src={`http://127.0.0.1:8000/storage/${pc.image}`} width="150px"></img>
                    <button onClick={()=>suprimeclavier(pc.id)}>supprimer</button>
                </div>
            ))}
        </div>
        {!loding && pc.length==0 &&(
            <p>aucune pc disponible</p>
        )}
    </div>
) 
}