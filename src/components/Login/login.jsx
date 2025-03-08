"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
// import styles from "./styles.module.css";

export default function FormLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "usuario@example.com" && password === "123456") {
      console.log("Inicio de sesión exitoso");
      router.push("/user");
    } else {
      alert("Correo o contraseña incorrectos");
    }
  };

  return (
    <form onSubmit={handleLogin} className={styles.form}>
      <label>Email</label>
      <input
        type="email"
        placeholder="Introduce tu correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label>Contraseña</label>
      <input
        type="password"
        placeholder="Introduce tu contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Entrar</button>
    </form>
  );
}
