"use client";

import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "@/components/Header/Header";
import { useEffect, useState } from "react";
import { useApiManager } from "@/hooks/useApiManager";
import { API_URL } from "@/hooks/useApiManager";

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

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { get } = useApiManager();
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await get("subastas/categorias/");
        console.log("Categorías obtenidas:", data);
        setCategories(data.results);
      } catch (error) {
        console.error("Error al obtener las categorías:", error);
        setCategories([]); // en caso de que categories no devuelva un array con las categorías
      }
    };
    fetchCategories();
  }, [get]);

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className={styles.mainHomePage}>
        <div className={styles.gridTop}>
          <section className={styles.featuredAuctions}>
            <h2>My Auctions</h2>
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
            <h2>My Bids</h2>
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
          {categories.map((categorie, index) => (
            <div key={index} className={styles.categoryItem}>
              <Image
                src={`/${categorie.name.toLowerCase()}.png`}
                alt={categorie.name}
                width={120}
                height={120}
                className={styles.roundImage}
              />
              <p className={styles.categoryName}>{categorie.nombre}</p>
            </div>
          ))}
        </nav>

        <section className={styles.featuredAuctions}>
          <h2>All Auctions</h2>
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
