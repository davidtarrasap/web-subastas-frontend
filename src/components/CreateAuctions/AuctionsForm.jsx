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

export default function AuctionsForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formRef = useRef(null);
  const { addBid } = useBids();
  const { get } = useApiManager();

  const bidId = searchParams.get("id");

  const [token, setToken] = useState(null);
  useEffect(() => {
    const sessionToken = sessionStorage.getItem("accessToken");
    setToken(sessionToken);
    if (!sessionToken) {
      router.push("/login");
    }
  }, [router]);

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await get("subastas/categorias/");
        console.log("Categorías obtenidas:", data);
        setCategories(data.results);
      } catch (error) {
        console.error("Error al obtener las categorías:", error);
        setCategories([]); // en caso de que categories no devuelva un array con las categorías
      }
    };
    fetchCategories();
  }, [get]);

  // si estamos actualizando una subasta, mostramos los datos anteriores
  useEffect(() => {
    if (bidId && token) {
      const fetchBid = async () => {
        try {
          const bid = await get(`subastas/${bidId}/`);
          if (formRef.current) {
            formRef.current.title.value = bid.title;
            formRef.current.description.value = bid.description;
            formRef.current.price.value = bid.price;
            formRef.current.closing_date.value = bid.closing_date.split("T")[0];
            formRef.current.stock.value = bid.stock;
            formRef.current.brand.value = bid.brand;
            formRef.current.thumbnail.value = bid.thumbnail || "";
            formRef.current.rating.value = bid.rating || "";
            formRef.current.status.value = bid.status || "open";
            formRef.current.category.value = bid.category || "";
          }
        } catch (error) {
          console.error("Error al obtener la subasta:", error);
        }
      };
      fetchBid();
    }
  }, [bidId, get, token]);
  
  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset(); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Debes iniciar sesión para crear una subasta.");
      router.push("/login");
      return;
    }

    const formData = new FormData(e.target);
    const body = {
      title: formData.get("title"),
      description: formData.get("description"),
      price: formData.get("price"),
      closing_date: formData.get("closing_date"),
      stock: formData.get("stock"),
      brand: formData.get("brand"),
      thumbnail: formData.get("thumbnail"),
      rating: formData.get("rating"),
      status: formData.get("status"),
      category: formData.get("category"),
    };

    // Hacemos el fetch al backend para crear la subasta
    try {
      const url = bidId ? `${API_URL}subastas/${bidId}/` : `${API_URL}subastas/`;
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
        console.log("Error details from backend:", errorData);
        throw new Error(`Error al crear la subasta: ${response.status} - ${JSON.stringify(errorData)}`);
      }

      const newBid = await response.json();
      addBid(newBid);

      alert("¡Subasta creada!");
      router.push("/myAuctions")
    } catch (error) {
      console.error("Error:", error);
      alert("Hubo un problema al crear la subasta");
    }
  };

  if (!token) return null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
      <button type="button" onClick={handleReset} className={styles.button}>
        Limpiar
      </button>

      <label htmlFor="title">Título</label>
      <TextField
        id="title"
        name="title"
        label="Title"
        size="small"
        required
      />

      <label htmlFor="description">Descripción</label>
      <TextField
        id="description"
        name="description"
        label="Description"
        size="small"
        multiline
        rows={3}
        required
      />

      <label htmlFor="price">Precio Inicial</label>
      <TextField
        id="price"
        name="price"
        label="Precio Inicial"
        size="small"
        type = "number"
        step = "0.001"
        required
      />

      <label htmlFor="closing_date">Fecha límite de la subasta</label>
      <TextField
        id="closing_date"
        name="closing_date"
        type="date"
        size="small"
        required
      />

      <label htmlFor="stock">Stock</label>
      <TextField
        id="stock"
        name="stock"
        label="Stock"
        size="small"
        type = "number"
        required
      />

      <label htmlFor="brand">Brand</label>
      <TextField
        id="brand"
        name="brand"
        label="brand"
        size="small"
        required
      />

      <label htmlFor="thumbnail">URL imagen</label>
      <TextField
        id="thumbnail"
        name="thumbnail"
        label="thumbnail"
        size="small"
        required
      />

      <label htmlFor="rating">Calificación (0-5)</label>
      <TextField
        id="rating"
        name="rating"
        label="rating"
        type="number"
        size="small"
        min = "0"
        max = "5"
        required
      />

      <label htmlFor="status">Estado</label>
      <TextField
        id="status"
        name="status"
        label="status"
        size="small"
        required
      />

      <label htmlFor="category">Categoría</label>
      <select name="category" required>
        <option value="">Selecciona una categoría</option>
        {Array.isArray(categories) && categories.map((category) => (
          <option key={category.id} value={category.id}>{category.name}</option>
        ))}
      </select>

      <button type="submit" className={styles.button}>{bidId ? "Update Bid" : "Create Bid"}</button>
    </form>
  );
}
