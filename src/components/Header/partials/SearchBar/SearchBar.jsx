"use client";
import { FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";
import { useRouter } from "next/navigation";
import { useApiManager } from "@/hooks/useApiManager";
import { API_URL } from "@/hooks/useApiManager";
import { useState, useEffect } from "react";

export default function SearchBar({ searchQuery, setSearchQuery }) {

  const router = useRouter();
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

  const handleSearch = () => {
    const trimQuery = searchQuery.trim();
    setSearchQuery(trimQuery);
    if (trimQuery) {
      router.push(`/search?query=${encodeURIComponent(trimQuery)}`);
    }
    // setSearchQuery(searchQuery ? searchQuery.trim() : "");
  };

  // Manejar tecla Enter
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchBar}>
        <FaSearch className={styles.icon} />
        <input
          type="text"
          placeholder="Buscar subastas..."
          className={styles.searchInput}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <select className={styles.categorySelect}>
          <option value="all">Todas las categorías</option>
          {categories.map((category, index) => (
            <option key={index} value={category.name.toLowerCase()}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <button type="button" className={styles.button} onClick={handleSearch}>Search</button>
    </div>
  );
}

