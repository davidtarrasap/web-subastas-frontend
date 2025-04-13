"use client";
import React, { useEffect, useState } from 'react';
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
// import styles from "./styles.module.css"
import { Button, TextField, Typography, List } from "@mui/material";
import { useBid } from "@/context/bidContext"
import { useApiManager } from '@/hooks/useApiManager';
import { API_URL } from "@/hooks/useApiManager";

const AuctionBids = () => {
    const { bids, setBids, deleteBid } = useBid(); 
    const { get, post, put, del } = useApiManager();
    const searchParams = useSearchParams();
    const auctionId = searchParams.get("auctionId");

    useEffect(() => {
        if (auctionId) {
            const fetchBids = async () => {
                try {
                    const bidsData = await get(`api/subastas/${auctionId}/pujas/`);
                    setBids(Array.isArray(bidsData) ? bidsData : []);
                } catch (error) {
                    console.error("Error al obtener las pujas:", error);
                }
            };
            fetchBids();
        }
    }, [auctionId, get, setBids]);

    return (
        <div>
          <Typography variant="h4" gutterBottom>
            Pujas para esta subasta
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
      );
    }

export default AuctionBids;