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
  const router = useRouter();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      router.push(`/search?query=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div className={styles.searchContainer}>
      <form onSubmit={handleSearchSubmit} className={styles.searchBar}>
        <FaSearch className={styles.icon} onClick={handleSearchSubmit}/>
        <input
          type="text"
          placeholder="Buscar..."
          className={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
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

      <button type="submit" className={styles.button} onClick={handleSearchSubmit}>
        Buscar
      </button>
    </div>
  );
}