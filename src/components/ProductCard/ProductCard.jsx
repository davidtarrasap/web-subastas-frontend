"use client";

import { useEffect, useState } from "react";
import subastasData from "@/data/subastas.json";
import { TextField, Typography } from "@mui/material";

export default function AuctionsComponent( {searchQuery}) {
  // si no ha buscado nada el usuario, lo mostramos todo
  const [visibleBid, setVisibleBid] = useState([]);

  useEffect(() => {
    console.log("Subastas cargadas:", subastasData);

    if (!searchQuery?.trim()) {
      setVisibleBid(subastasData || []);
    }

    const filteredBids = (subastasData || []).filter((bid) => 
      bid.titulo?.toLowerCase().includes(searchQuery.toLowerCase())

    );
    setVisibleBid(filteredBids);
  }, [searchQuery]);

  return (
    <div>
      {visibleBid.length > 0 ? (
        visibleBid.map((bid, idx) => (
          <Typography key = {`bid-${idx}`}>
            {bid.titulo} - {bid.ultimaOferta}
          </Typography>
          ))
        ) : (
          <Typography>
            No results found
          </Typography>
        )}
    </div>
  );
  
}