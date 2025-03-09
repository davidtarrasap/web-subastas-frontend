"use client";
import { FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";
import subastasData from "@/data/subastas.json";
import { useState, useEffect } from "react";
import { TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";



export default function SearchBar({ searchQuery, setSearchQuery }) {

  const handleSearch = () => {
    setSearchQuery(searchQuery.trim());
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchBar}>
        <FaSearch className={styles.icon} />
        <input
          type="text"
          placeholder="Buscar..."
          className={styles.searchInput}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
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
      </div>
      <button type="button" className={styles.button} onClick={handleSearch}>Search</button>
    </div>
  );
}
