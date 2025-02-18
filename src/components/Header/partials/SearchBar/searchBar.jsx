"use client";
import { FaSearch } from "react-icons/fa";
import styles from "./styles.module.css";
import subastasData from "@/data/subastas.json"
import { TextField, Typography } from "@mui/material";
import { useState } from "react";
import Link from "next/link"; 


export default function SearchBar() {
    const [subastasVisible, setSubastasVisibles] = useState(
        subastasData
    );
    const manejadorBusqueda = (event) => {
      const value = event.target.value;

      setSubastasVisibles(
        subastasData.filter((subastas) => {
          return subastas.nombre.includes(value);
        })
      )
    };


    return (
        <div className={styles.searchContainer}>
          <div className={styles.searchBar}>
            <Link href="/search">
              <FaSearch className={styles.icon}/>
            </Link>
            <input type="text" placeholder="Buscar..." className={styles.searchInput} />
            <select className={styles.categorySelect}>
              <option value="all">Todas las categorías</option>
              <option value="toys">Juguetes</option>
              <option value="fashion">Moda</option>
              <option value="home">Casa</option>
              <option value="sports">Deportes</option>
              <option value="collection">Coleccionismo</option>
              <option value="electronics">Electrodomésticos</option>
            </select>
          </div>
          <Link href="/search">
            <button className={styles.button}>Buscar</button>
          </Link>
        </div>
    );
}
