"use client";

import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Header from "@/components/Header/Header";
import { useEffect, useState } from "react";
import { useApiManager } from "@/hooks/useApiManager";
import { API_URL } from "@/hooks/useApiManager";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { get } = useApiManager();
  const [auctions, setAuctions] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesResponse = await fetch(
          "http://127.0.0.1:8000/api/subastas/categorias/",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (!categoriesResponse.ok) {
          throw new Error(`HTTP error! status: ${categoriesResponse.status}`);
        }
        const categoriesData = await categoriesResponse.json();
        console.log("Categorías obtenidas:", categoriesData);

        // Validate categories data
        if (categoriesData && Array.isArray(categoriesData.results)) {
          setCategories(categoriesData.results);
        } else {
          console.warn(
            "Categories data is not in expected format:",
            categoriesData
          );
          setCategories([]);
        }

        const token = localStorage.getItem("accessToken");
        const auctionsResponse = await fetch(
          "http://127.0.0.1:8000/api/subastas",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              ...(token ? { Authorization: `Bearer ${token}` } : {}),
            },
          }
        );
        if (!auctionsResponse.ok) {
          throw new Error(`HTTP error! status: ${auctionsResponse.status}`);
        }
        const auctionsData = await auctionsResponse.json();
        console.log("Subastas obtenidas:", auctionsData);

        if (auctionsData && Array.isArray(auctionsData.results)) {
          setAuctions(auctionsData.results);
        } else {
          console.warn(
            "Auctions data is not in expected format:",
            auctionsData
          );
          setAuctions([]);
        }
      } catch (error) {
        console.error("Error al obtener las categorías:", error);
        setCategories([]); // en caso de que categories no devuelva un array con las categorías
        setAuctions([]); // en caso de que no haya subastas
      }
    };
    fetchCategories();
  }, [get]);

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <main className={styles.mainHomePage}>
        <nav className={styles.menuCategories}>
          {categories.length > 0 ? (
            categories.map((categorie, index) => (
              <div key={index} className={styles.categoryItem}>
                <Image
                  src={`/${categorie.name.toLowerCase()}.png`}
                  alt={categorie.name}
                  width={120}
                  height={120}
                  className={styles.roundImage}
                />
                <p className={styles.categoryName}>{categorie.name}</p>
              </div>
            ))
          ) : (
            <p>No hay categorias disponibles</p>
          )}
        </nav>
        <section className={styles.featuredAuctions}>
          <h2>All Auctions</h2>
          <div className={styles.articlesContainer}>
            {auctions.length > 0 ? (
              auctions.map((auction) => (
                <Link
                  key={auction.id}
                  href={`/productos/${auction.id}`}
                  className={styles.articleCard}
                >
                  <div className={styles.imageContainer}>
                    <Image
                      src={auction.imagen}
                      alt={auction.title}
                      width={200}
                      height={200}
                    />
                  </div>
                  <p className={styles.articleTitle}>{auction.title}</p>
                  <p className={styles.articlePrice}>
                    Última oferta: {auction.price}
                  </p>
                </Link>
              ))
            ) : (
              <p>No hay subastas disponibles.</p>
            )}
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
