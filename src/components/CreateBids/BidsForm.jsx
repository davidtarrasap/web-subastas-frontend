"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./styles.module.css";

import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';



export default function BidsForm() {
  const router = useRouter();
  const formRef = useRef(null);
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí podría ir una validacion o llamada a backend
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
        id="title"
        name="title"
        label="Nombre"
        size="small"
        required
      />

      <label htmlFor="description">Descripción</label>
      <TextField
        id="description"
        name="description"
        label="Descripción"
        size="small"
        multiline
        rows={3}
        required
      />

      <label htmlFor="deadline">Fecha límite de la subasta</label>
      <TextField
        id="deadline"
        name="deadline"
        type="date"
        size="small"
        required
      />

      <label htmlFor="image" >
        Subir Imágenes
      </label>
      <input
      id="image"
      name="image"
      type="file"
      multiple
      required
      /> <br />

      <button type="submit" className={styles.button}>Create Bid</button>
    </form>
  );
}
