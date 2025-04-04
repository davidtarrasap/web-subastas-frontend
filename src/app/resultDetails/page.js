"use client";

import { useSearchParams } from "next/navigation";
import subastasData from "@/data/subastas.json";
import BidDetails from "@/components/DetailsBid/DetailsBid";
import Header from "@/components/Header/Header"; // Importa tu Header
import { useState } from "react";

export default function ResultDetails() {
  const searchParams = useSearchParams();
  const auctionId = searchParams.get("id");
  const [searchQuery, setSearchQuery] = useState("");

  if (!auctionId) {
    return (
      <>
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <h1>Error: No se ha proporcionado un ID de subasta.</h1>
      </>
    );
  }

  const auction = subastasData.find(
    (auction) => auction.id.toString() === auctionId
  );

  if (!auction) {
    return (
      <>
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <h1>Subasta no encontrada</h1>
      </>
    );
  }

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <BidDetails auction={auction} />
    </>
  );
}
