"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./styles.module.css";

import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import { useBid } from "@/context/bidContext"
import { useApiManager } from "@/hooks/useApiManager"; 
import { API_URL } from "@/hooks/useApiManager"; 

export default function BidsForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef(null);
  const { addBid, updateBid } = useBid();
  const { get, post, put, del } = useApiManager();
  const auctionId = searchParams.get("id");
  // const bidId = searchParams.get("id");

  // useEffect(() => {
  //   // if (auctionId && bidId && token) 
  //   if (auctionId && bidId) {
  //     const fetchAuction = async () => {
  //       try {
  //         // const bid = await get(`api/subastas/${auctionId}/pujas/${bidId}/`);
  //         const bid = await get(`api/subastas/${auctionId}/pujas/`);
  //         if (formRef.current) {
  //           formRef.current.bid_price.value = bid.bid_price || "";
  //           formRef.current.bidder.value = bid.bidder || "";
  //         }
  //       } catch (error) {
  //         console.error("Error al obtener la puja:", error);
  //       }
  //     };
  //     fetchAuction();
  //   }
  // }, [auctionId, get]);
  //[auctionId, bidId, get]);
  // [auctionId, get, token]);
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = {
        bid_price: parseFloat(formData.get("bid_price")),
        bidder: formData.get("bidder"),
        auction: auctionId
    };

    try {
      const newBid = await post(`api/subastas/${auctionId}/pujas/`, body);
      addBid(newBid);
      alert("¡Puja creada!");
      router.push(`/myAuctions`);
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al crear la puja");
    }

    // try {
    //   let newBid;
    //   if (bidId) {
    //     newBid = await put(`api/subastas/${auctionId}/pujas/${bidId}/`, body);
    //     updateBid(newBid);
    //   } else {
    //     newBid = await post(`api/subastas/${auctionId}/pujas/`, body);
    //     addBid(newBid);
    //   }
    //   alert("¡Puja creada!");
    //   router.push("/myAuctions")
    // } catch (error) {
    //   console.error("Error:", error);
    //   alert("Hubo un problema al crear la puja");
    // }
  };

  // if (!token) return null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <button type="button" onClick={handleReset} className={styles.button}>
        Limpiar
      </button>

      <label htmlFor="bidder">Pujante</label>
      <TextField
        id="bidder"
        name="bidder"
        label="Bidder"
        size="small"
        required
      />

      <label htmlFor="bid_price">Precio Puja</label>
      <TextField
        id="bid_price"
        name="bid_price"
        label="Precio Inicial"
        size="small"
        type = "number"
        step = "0.001"
        required
      />

      <button type="submit" className={styles.button}>{auctionId ? "Update Bid" : "Create Bid"}</button>
    </form>
  );
}
