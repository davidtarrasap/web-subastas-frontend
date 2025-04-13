"use client";

import { useSearchParams } from "next/navigation";
import Header from "@/components/Header/Header";
import { useState, useEffect } from "react";
import { useApiManager } from "@/hooks/useApiManager";
import { Typography, List, ListItem, ListItemText } from "@mui/material";

export default function BidsList() {
  const searchParams = useSearchParams();
  const auctionId = searchParams.get("id");
  const { get } = useApiManager();
  const [searchQuery, setSearchQuery] = useState("");
  const [bids, setBids] = useState([]);
  const [auctionTitle, setAuctionTitle] = useState("");

  useEffect(() => {
    if (auctionId) {
      const fetchBids = async () => {
        try {
          // Obtener las pujas de la subasta
          const bidsData = await get(`api/subastas/${auctionId}/pujas/`);
          setBids(Array.isArray(bidsData) ? bidsData : []);
        } catch (error) {
          console.error("Error al obtener las pujas:", error);
        }
      };
      fetchBids();
    }
  }, [auctionId, get]);

  if (!auctionId) {
    return (
      <>
        <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <Typography
          variant="h6"
          style={{ textAlign: "center", marginTop: "20px", color: "red" }}
        >
          Error: No se ha proporcionado un ID de subasta.
        </Typography>
      </>
    );
  }

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div>
        <Typography variant="h4" gutterBottom>
          Pujas para: {auctionTitle || "Cargando..."}
        </Typography>
        {bids.length === 0 ? (
          <Typography
            variant="body1"
            style={{ textAlign: "center", marginTop: "20px", color: "red" }}
          >
            No hay pujas para esta subasta.
          </Typography>
        ) : (
          <List>
            {bids.map((bid, index) => (
              <ListItem key={index}>
                <ListItemText
                  primary={`Puja: ${bid.bid_price}$`}
                  secondary={`Por: ${bid.bidder}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </div>
    </>
  );
}
