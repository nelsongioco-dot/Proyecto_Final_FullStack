import React, { createContext, useContext, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("organizador_sesion"));
    } catch {
      return null;
    }
  });

  async function iniciarSesion(correo, contrasena) {
    const datos = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ correo, contrasena })
    });

    if (!datos.token || !datos.usuario) {
      throw new Error("Respuesta de sesion incorrecta");
    }

    sessionStorage.setItem("organizador_sesion", JSON.stringify(datos));
    setSesion(datos);
  }

  async function registrar(nombre, correo, contrasena) {
    return api("/auth/registro", {
      method: "POST",
      body: JSON.stringify({ nombre, correo, contrasena })
    });
  }

  function cerrarSesion() {
    sessionStorage.removeItem("organizador_sesion");
    setSesion(null);
  }

  return (
    <AuthContext.Provider value={{
      sesion, iniciarSesion, registrar, cerrarSesion
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
