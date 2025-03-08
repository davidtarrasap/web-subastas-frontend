"use client";

import { useState } from "react";
import AuctionsComponent from "@/components/ProductCard/ProductCard";
import { TextField, Typography } from "@mui/material";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  return (
    <div>
      <h1>Search Auctions</h1>

      <TextField
        label="Search bid"
        variant="outlined"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <AuctionsComponent searchQuery={query} />
    </div>
  );
}
