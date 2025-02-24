"use client";
import Link from "next/link";
import FormLogin from "@/components/Login/login";
import VideoBackground from "@/components/VideoBackground"; // Opcional
import styles from "./styles.module.css";

export default function LoginPage() {
  return (
    <div className={styles.container}>
      <section className={styles.leftColumn}>
        <h1>Iniciar Sesión</h1>
        <FormLogin />
      </section>
      <section className={styles.rightColumn}>
        <VideoBackground />{" "}
        {/* Si no queremos el video, eliminamos esta línea */}
      </section>
    </div>
  );
}
