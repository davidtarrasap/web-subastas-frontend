"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import HeaderSimple from "@/components/Header/HeaderLR";
import VideoBackground from "@/components/Login/partials/VideoBackground/VideoBackGround";
import { useApiManager } from "@/hooks/useApiManager";
import { API_URL } from "@/hooks/useApiManager";

const ChangePasswordPage = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const router = useRouter();
  const { post } = useApiManager();

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Las contraseñas no coinciden.");
      return;
    }

    try {
      const response = await post(`api/users/change-password/`, {
        old_password: currentPassword,
        new_password: newPassword,
      });
      if (response.success) {
        alert("Contraseña cambiada exitosamente.");
        router.push("/login");
      } else {
        alert("Error al cambiar la contraseña: " + response.message);
      }
    } catch (error) {
      console.error("Error:", error.message);
      alert("Error al cambiar la contraseña: " + error.message);
    }
  };

  return (
    <>
      <HeaderSimple />
      <section className={styles.mainLogin}>
        <section className={styles.leftColumn}>
          <form onSubmit={handlePasswordChange} className={styles.form}>
            <h2 className={styles.input}>Cambiar Contraseña</h2>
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
