"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./styles.module.css";

import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import { useBids } from "@/context/BidContext"



export default function BidsForm() {
  const router = useRouter();
  const formRef = useRef(null);
  const { addBid } = useBids();
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBid = {
      id: Date.now(),
      nombre: e.target.nombre.value,
      descripcion: e.target.descripcion.value,
      precioInicial: e.target.precioInicial.value,
      fechaCierre: e.target.fechaCierre.value,
      imagen: e.target.imagen.files[0] ? URL.createObjectURL(e.target.imagen.files[0]) : null,
    };

    addBid(newBid);

    
    alert("¡Subasta creada!");
    router.push("/myBids")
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

      <button type="submit" className={styles.button}>Create Bid</button>
    </form>
  );
}
