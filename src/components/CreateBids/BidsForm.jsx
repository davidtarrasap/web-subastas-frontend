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

  // useEffect(() => {
  //   if (!auctionId) {
  //     alert("No se proporcionó un ID de subasta válido.");
  //     router.push("/myAuctions");
  //   }
  // }, [auctionId, router]);
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (!auctionId) {
    //   alert("ID de subasta no válido.");
    //   return;
    // }

    const formData = new FormData(e.target);
    const body = {
        bid_price: parseFloat(formData.get("bid_price")),
        auction: auctionId
    };

    try {
      const newBid = await post(`api/subastas/${auctionId}/pujas/`, body);
      addBid(newBid);
      alert("¡Puja creada!");
      router.push(`/myBids`);
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al crear la puja");
    }
  };

  // if (!auctionId) return null;
  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <button type="button" onClick={handleReset} className={styles.button}>
        Limpiar
      </button>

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

      <button type="submit" className={styles.button}>{"Create Bid"}</button>
    </form>
  );
}
