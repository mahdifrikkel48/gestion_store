import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Admin from "./Admin";
import Addpc from "./addpc";
import "./Login.css";
import Login from "./login";
import AdminChoix from "./adminchix";
import Addpcpo from "./adpcportable";
import Addecran from "./addecran";
import Clavier from "./clavier";
import Souris from "./Souris";
import Accesiore from "./accesiore";
import Afficher from "./homme(2)";
import Updatepc from "./updatepc";
import Upt from "./updatechios";
import UpdatePc from "./updatepc";
import UpdatePcpo from "./updatepcport";
import Updateclavier from "./updateclavier";
import Updateecran from "./updateecran";
import Updatesouris from "./updateseris";
import Updateaccessoire from "./updateaccesior";
import Delete from "./delete";

function Protected({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Protected><Admin /></Protected>} />
        <Route path="/addpc" element={<Protected><Addpc /></Protected>} />
        <Route path="/AdminChoix" element={<Protected><AdminChoix /></Protected>} />
        <Route path="/Addpcpo" element={<Protected><Addpcpo /></Protected>} />
        <Route path="/ecran" element={<Addecran/>}/>
        <Route path="/clavier" element={<Clavier/>}/>
        <Route path="/souris" element={<Souris/>}/>
        <Route path="/accesior" element={<Accesiore/>}/>
        <Route path="/homme" element={<Afficher/>}/>
         <Route path="/upt" element={<Upt/>}></Route>
         <Route path="/updatepc/:id" element={<UpdatePc />} />zz
         <Route path="/updateportable/:id" element={<UpdatePcpo/>} />
         <Route path="/updateclavier/:id" element={<Updateclavier/>} />
         <Route path="/updateecran/:id" element={<Updateecran/>} />
          <Route path="/suprimer" element={<Delete/>} />
         <Route path="/updatesouris/:id" element={<Updatesouris/>}/>
          <Route path="/updateaccessoire/:id" element={<Updateaccessoire/>}/>
        <Route path="*" element={<Navigate to="/homme" replace />} />
      </Routes>
    </BrowserRouter>
    
  );
}