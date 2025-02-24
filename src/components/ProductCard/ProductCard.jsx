"use client";

import { useEffect, useState } from "react";
import subastasData from "@/data/subastas.json";
import { TextField, Typography } from "@mui/material";

export default function AuctionsComponet( {searchQuery}) {
  const [visibleBid, setVisibleBid] = useState(subastasData);

  // const handleBid = (event) => {
  //   const value = event.target.value.toLowerCase();

  useEffect(() => {
    if (searchQuery)
    {
      setVisibleBid(
        subastasData.filter((bid) => bid.titulo.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    else
    {
      setVisibleBid(subastasData);
    }
    }, [searchQuery]);
    

  return (
    <div>
      {visibleBid.lenght > 0 ? (
        visibleBid.map((bid, idx) => (
          <Typography key = {`bid-${idx}`}>
            {bid.name} - {bid.value}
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