"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import styles from "./styles.module.css";

import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import { useBids } from "@/context/BidContext"
import { useApiManager } from "@/hooks/useApiManager"; 
import { API_URL } from "@/hooks/useApiManager"; 
import { userAgent } from "next/server";

export default function BidsForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef(null);
  const { addBid } = useBids();
  const { get } = useApiManager();

  const bidId = searchParams.get("id");

  // si estamos actualizando una subasta, mostramos los datos anteriores
  useEffect(() => {
    if (bidId) {
      const fetchBid = async () => {
        try {
          const bid = await get(`subastas/${bidId}`);
          if (formRef.current) {
            formRef.current.nombre.value = bid.nombre;
            formRef.current.descripcion.value = bid.descripcion;
            formRef.current.precioInicial.value = bid.precioInicial;
            formRef.current.fechaCierre.value = bid.fechaCierre.split("T")[0]; // Ajustar formato de fecha
          }
        } catch (error) {
          console.error("Error al obtener la subasta:", error);
        }
      };
      fetchBid();
    }
  }, [bidId, get]);
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre", e.target.nombre.value,);
    formData.append("descripcion", e.target.descripcion.value,);
    formData.append("precioInicial", e.target.precioInicial.value,);
    formData.append("fechaCierre", e.target.fechaCierre.value,);
    formData.append("imagen", e.target.imagen.value,);

    if (e.target.imagen.files[0]) {
      formData.append("imagen", e.target.imagen.files[0]);
    }

    // Hacemos el fetch al backend para crear la subasta
    try {
      const url = bidId ? `${API_URL}subastas/${bidId}` : `${API_URL}subastas`;
      const method = bidId ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Error al crear la subasta");
      }

      const newBid = await response.json();
      addBid(newBid);

      alert("¡Subasta creada!");
      router.push("/myBids")
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al crear la subasta");
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <button type="button" onClick={handleReset} className={styles.button}>
        Limpiar
      </button>

      <label htmlFor="title">Nombre/Título</label>
      <TextField
        id="nombre"
        name="nombre"
        label="Nombre"
        size="small"
        required
      />

      <label htmlFor="description">Descripción</label>
      <TextField
        id="descripcion"
        name="descripcion"
        label="Descripción"
        size="small"
        multiline
        rows={3}
        required
      />

      <label htmlFor="precioInicial">Precio Inicial</label>
      <TextField
        id="precioInicial"
        name="precioInicial"
        label="Precio Inicial"
        size="small"
        required
      />

      <label htmlFor="fechaCierre">Fecha límite de la subasta</label>
      <TextField
        id="fechaCierre"
        name="fechaCierre"
        type="date"
        size="small"
        required
      />

      <label htmlFor="imagen" >
        Subir Imágenes
      </label>
      <input
      id="imagen"
      name="imagen"
      type="file"
      multiple
      required
      /> <br />

      <button type="submit" className={styles.button}>{bidId ? "Updata Bid" : "Create Bid"}</button>
    </form>
  );
}
