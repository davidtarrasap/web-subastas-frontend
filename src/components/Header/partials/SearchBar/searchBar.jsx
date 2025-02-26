"use client";
import { FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";
import subastasData from "@/data/subastas.json"
import { TextField, Typography } from "@mui/material";
import { useState } from "react";
import Link from "next/link"; 
import { useRouter } from "next/navigation";


export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [subastasVisible, setSubastasVisibles] = useState(subastasData);
  const router = useRouter();

  // Función para filtrar subastas cuando el usuario escribe
  const manejadorBusqueda = (event) => {
    const value = event.target.value.toLowerCase();
    setQuery(value);

    setSubastasVisibles(
      subastasData.filter((subasta) =>
        subasta.nombre.toLowerCase().includes(value)
      )
    );
  };

  // Función para redirigir a /search con el texto de búsqueda
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      router.push(`/search?query=${query}`);
    }
  };

  return (
    <div className={styles.searchContainer}>
      <form onSubmit={handleSearchSubmit} className={styles.searchBar}>
        <FaSearch className={styles.icon} />
        <input
          type="text"
          placeholder="Buscar..."
          className={styles.searchInput}
          value={query}
          onChange={manejadorBusqueda}
        />
        <select className={styles.categorySelect}>
          <option value="all">Todas las categorías</option>
          <option value="toys">Juguetes</option>
          <option value="fashion">Moda</option>
          <option value="home">Casa</option>
          <option value="sports">Deportes</option>
          <option value="collection">Coleccionismo</option>
          <option value="electronics">Electrodomésticos</option>
        </select>
      </form>

      {/* Sugerencias debajo de la barra de búsqueda en la misma columna */}
      {query && subastasVisible.length > 0 && (
        <div className={styles.suggestions}>
          {subastasVisible.map((subasta) => (
            <Link key={subasta.id} href={`/productos/${subasta.id}`} className={styles.suggestionItem}>
              {subasta.nombre}
            </Link>
          ))}
        </div>
      )}

      <button type="submit" className={styles.button} onClick={handleSearchSubmit}>
        Buscar
      </button>
    </div>
  );
}