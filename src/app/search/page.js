"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header/Header";
import styles from "./page.module.css";
import { TextField, Typography } from "@mui/material";
import subastasData from "@/data/subastas.json";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("query") || "";
  // const [searchQuery, setSearchQuery] = useState("");
  const [filteredBid, setFilteredBid] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (searchQuery?.trim()) {
      const results = subastasData.filter((bid) =>
        bid.nombre?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBid(results);
    } else {
      setFilteredBid([]);
    }
    setHasSearched(true);
  }, [searchQuery]);

  return (
    <div>
      <Header />
      {/* <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} /> */}
      <h1>Search Auctions</h1>
      <div className="search-results-main">
        {filteredBid.length > 0
          ? filteredBid.map((bid) => (
              <div key={bid.id} className={styles.resultCard}>
                {/* <img
                  src={bid.imagen}
                  alt={bid.titulo}
                  className={styles.itemImage}
                /> */}
                <div className={styles.itemInfo}>
                  <Typography variant="h6">{bid.nombre}</Typography>
                  <Typography variant="body2">{bid.descripcion}</Typography>
                  <Typography variant="body1">
                    Last offer: ${bid.ultimaOferta}
                  </Typography>
                </div>
              </div>
            ))
          : hasSearched && (
              <Typography className={styles.noResults}>
                No results found
              </Typography>
            )}
      </div>
    </div>
  );
}
