"use client";
import { FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";
import subastasData from "@/data/subastas.json";
import { useState, useEffect } from "react";
import { TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";



export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [filteredBid, setFilteredBid] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const router = useRouter();

  const handleSearch = () => {
    if (!query?.trim()) {
      setFilteredBid(subastasData);
    } else {
      const results = (subastasData).filter((bid) => 
        bid.titulo?.toLowerCase().includes(query.toLowerCase())
  
      );
      setFilteredBid(results);
    }
    setHasSearched(true);
    router.push(`/search?query=${encodeURIComponent(query)}`);
  };



  return (
    <div className={styles.searchContainer}>
      <div className={styles.searchBar}>
        <FaSearch className={styles.icon} />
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
      </div>
      <button type="button" className={styles.button} onClick={handleSearch}>Search</button>
      <div className="search-results-main">
        {filteredBid.length > 0 ? (
          filteredBid.map((bid) => (
            <div key = {bid.id} className={styles.resultCard}>
              <img src={bid.imagen} alt = {bid.titulo} className={styles.itemImage}/>
              <div className={styles.itemInfo}>
              <Typography variant = "h6">{bid.titulo}</Typography>
              <Typography variant = "body2">{bid.descripcion}</Typography>
              <Typography variant = "body1">Last offer: ${bid.ultimaOferta}</Typography>
              </div>
            </div>
            ))
          ) : (
            hasSearched && (
              <Typography className={styles.noResults}>No results found</Typography>

            )
          )}
      </div>
    </div>
  );
}