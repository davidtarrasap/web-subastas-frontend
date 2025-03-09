"use client";

import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "@/components/Header/Header";
import { useState } from "react";

const subastas = [
  {
    id: 1,
    titulo: "Sofá Relaxo",
    precio: "1.000,00 EUR",
    imagen: "/productos/sofa.jpg",
  },
  {
    id: 2,
    titulo: "Botas para niño",
    precio: "20,00 EUR",
    imagen: "/productos/botas.jpg",
  },
];

const subastas_recientes = [
  {
    id: 1,
    titulo: "Sofá Relaxo",
    precio: "1.000,00 EUR",
    imagen: "/productos/sofa.jpg",
  },
  {
    id: 2,
    titulo: "Botas para niño",
    precio: "20,00 EUR",
    imagen: "/productos/botas.jpg",
  },
];

const categorias = [
  { nombre: "Juguetes", imagen: "/juguete.png" },
  { nombre: "Moda", imagen: "/moda.png" },
  { nombre: "Casa", imagen: "/casa.png" },
  { nombre: "Deportes", imagen: "/deportes.png" },
  { nombre: "Coleccionismo", imagen: "/coleccionismo.png" },
  { nombre: "Electrodomesticos", imagen: "/electrodomesticos.png" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className={styles.mainHomePage}>
        <div className={styles.gridTop}>
          <section className={styles.featuredAuctions}>
            <h2>Artículos vistos recientemente</h2>
            <div className={styles.articlesContainer}>
              {subastas_recientes.map((subasta) => (
                <Link
                  key={subasta.id}
                  href={`/productos/${subasta.id}`}
                  className={styles.articleCard}
                >
                  <div className={styles.imageContainer}>
                    <Image
                      src={subasta.imagen}
                      alt={subasta.titulo}
                      width={200}
                      height={200}
                    />
                  </div>
                  <p className={styles.articleTitle}>{subasta.titulo}</p>
                  <p className={styles.articlePrice}>
                    Última oferta: {subasta.precio}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.featuredAuctions}>
            <h2>Estoy pujando por</h2>
            <div className={styles.articlesContainer}>
              {subastas.map((subasta) => (
                <Link
                  key={subasta.id}
                  href={`/productos/${subasta.id}`}
                  className={styles.articleCard}
                >
                  <div className={styles.imageContainer}>
                    <Image
                      src={subasta.imagen}
                      alt={subasta.titulo}
                      width={200}
                      height={200}
                    />
                  </div>
                  <p className={styles.articleTitle}>{subasta.titulo}</p>
                  <p className={styles.articlePrice}>
                    Última oferta: {subasta.precio}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <nav className={styles.menuCategories}>
          {categorias.map((categoria, index) => (
            <div key={index} className={styles.categoryItem}>
              <Image
                src={categoria.imagen}
                alt={categoria.nombre}
                width={120}
                height={120}
                className={styles.roundImage}
              />
              <p className={styles.categoryName}>{categoria.nombre}</p>
            </div>
          ))}
        </nav>

        <section className={styles.decorativeImage}>
          <Image
            src="/fondo_pie_pag1.png"
            alt="Imagen decorativa"
            width={1450}
            height={500}
          />
        </section>
      </main>
    </>
  );
}
