"use client";

import { useSearchParams } from "next/navigation";
import subastasData from "@/data/subastas.json";
import BidDetails from "@/components/DetailsBid/DetailsBid";

export default function ResultDetails() {
  const searchParams = useSearchParams();
  const auctionId = searchParams.get("id");

  if (!auctionId) {
    return <h1>Error: No se ha proporcionado un ID de subasta.</h1>;
  }

  const auction = subastasData.find((bid) => bid.id.toString() === auctionId);

  if (!auction) {
    return <h1>Subasta no encontrada</h1>;
  }

  return <BidDetails auction={auction} />;
}
