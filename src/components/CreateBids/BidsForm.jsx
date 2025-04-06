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
  const { addBid } = useBid();
  const { get } = useApiManager();
  const auctionId = searchParams.get("id");
  const bidId = searchParams.get("bidId");
  const [token, setToken] = useState(null);

  useEffect(() => {
    const sessionToken = sessionStorage.getItem("accessToken");
    setToken(sessionToken);
    if (!sessionToken) {
      router.push("/login");
    }
  }, [router]);

  // si estamos actualizando una subasta, mostramos los datos anteriores
  useEffect(() => {
    if (auctionId && bidId && token) {
      const fetchAuction = async () => {
        try {
          const bid = await get(`subastas/${auctionId}/pujas/${bidId}/`);
          if (formRef.current) {
            formRef.current.bid_price.value = bid.bid_price || "";
            formRef.current.bidder.value = bid.bidder || "";
          }
        } catch (error) {
          console.error("Error al obtener la puja:", error);
        }
      };
      fetchAuction();
    }
  }, [auctionId, get, token]);
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Debes iniciar sesión para crear una puja.");
      router.push("/login");
      return;
    }

    const formData = new FormData(e.target);
    const body = {
        bid_price: parseFloat(formData.get("bid_price")),
        bidder: formData.get("bidder"),
        auction: auctionId
    };

    // Hacemos el fetch al backend para crear la subasta
    try {
      const url = bidId ? `${API_URL}subastas/${auctionId}/pujas/${bidId}/` : `${API_URL}subastas/${auctionId}/pujas/`;
      const method = bidId ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        body: JSON.stringify(body),
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json(); // Parse the error response
        alert(`Error: ${JSON.stringify(errorData)}`); // Show the error message to the user
        console.log("Error details from backend:", errorData);
        throw new Error(`Error al crear la puja: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const newBid = await response.json();
      addBid(newBid);

      alert("¡Puja creada!");
      router.push("/myAuctions")
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al crear la puja");
    }
  };

  if (!token) return null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <button type="button" onClick={handleReset} className={styles.button}>
        Limpiar
      </button>

      <label htmlFor="bidder">Título</label>
      <TextField
        id="bidder"
        name="bidder"
        label="Bidder"
        size="small"
        required
      />

      <label htmlFor="bid_price">Precio Inicial</label>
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
