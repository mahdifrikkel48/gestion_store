import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Admin from "./Admin";
import Addpc from "./addpc";
import "./Login.css";
import Login from "./login";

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
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}