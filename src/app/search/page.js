"use client";

import { useState } from "react";
import AuctionsComponet from "@/components/ProductCard/product-card";
import { TextField, Typography } from "@mui/material";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  return (
    <div>
      <h1>Search Auctions</h1>

      <TextField
        label="Search bid"
        variant="outlined"
        value="{query}"
        onChange={(e) => setQuery(e.target.value)}
      />

      <AuctionsComponet searchQuery={query} />
    </div>
  );
}
