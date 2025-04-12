"use client";
import React, { useState } from "react";
import styles from "./page.module.css";
import HeaderSimple from "@/components/Header/HeaderLR";
import VideoBackground from "@/components/Login/partials/VideoBackground/VideoBackGround";

const ChangePasswordPage = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    alert("Contraseña cambiada exitosamente.");
  };

  return (
    <>
      <HeaderSimple />
      <section className={styles.mainLogin}>
        <section className={styles.leftColumn}>
          <form onSubmit={handlePasswordChange} className={styles.form}>
            <h2 className={styles.userName}>Cambiar Contraseña</h2>
            <label className={styles.label}>
              Contraseña Actual:
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </label>
            <label className={styles.label}>
              Nueva Contraseña:
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </label>
            <label className={styles.label}>
              Confirmar Nueva Contraseña:
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </label>
            <button type="submit" className={styles.button}>
              Cambiar Contraseña
            </button>
          </form>
        </section>
        <section className={styles.rightColumn}>
          <VideoBackground />{" "}
        </section>
      </section>
    </>
  );
};

export default ChangePasswordPage;
