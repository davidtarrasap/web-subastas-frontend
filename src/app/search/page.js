"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header/Header";
import styles from "./page.module.css";
import { Button, TextField, Typography } from "@mui/material";
import subastasData from "@/data/subastas.json";
import Link from "next/link";
import Image from "next/image";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("query") || "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [filteredBid, setFilteredBid] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const router = useRouter();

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
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className={styles.searchResultsMain}>
        <h1>Search Auctions</h1>
        {filteredBid.length > 0
          ? filteredBid.map((bid) => (
              <div key={bid.id} className={styles.resultCard}>
                {/* <Image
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
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() =>
                      router.push(`/resultDetails?id=${String(bid.id)}`)
                    }
                    className={styles.viewAuctionButton}
                  >
                    View Bid
                  </Button>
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
