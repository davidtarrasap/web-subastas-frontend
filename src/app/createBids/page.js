"use client";
import Link from "next/link";
import BidsForm from "@/components/CreateBids/BidsForm";
import styles from "@/components/CreateBids/styles.module.css";
import HeaderSimple from "@/components/Header/HeaderLR";

export default function BidsFormPage() {
  return (
    <>
      <HeaderSimple />
      <section className={styles.mainLogin}>
        <section className={styles.leftColumn}>
          <h1>Crea tu Subasta</h1>
          <br />
          <BidsForm />
        </section>
        <section className={styles.rightColumn}>
          <h1>Añada imagenes del producto</h1>
          {/* <VideoBackground />{" "} */}
          {/* Si no queremos el video, eliminamos esta línea */}
        </section>
      </section>
    </>
  );
}
