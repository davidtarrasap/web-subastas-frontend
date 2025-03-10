"use client";

import Link from "next/link";
import styles from "./styles.module.css";
import Image from "next/image";
import { FaUser, FaShoppingCart, FaGavel, FaBell } from "react-icons/fa"; // Iconos de usuario, carrito, subastas y notificaciones
import SearchBar from "@/components/Header/partials/SearchBar/SearchBar"; // Importar el SearchBar
import { useState, useEffect } from "react";

export default function Header({ searchQuery, setSearchQuery }) {
  const [token, setToken] = useState(null);
  useEffect(() => {
    if (typeof window !== "undefined") {
      const sessionToken = sessionStorage.getItem("accessToken");
      setToken(sessionToken);
    }
  }, []);

  return (
    <header className={styles.header}>
      {/* Barra superior */}
      <div className={styles.topHeader}>
        {!token ? (
        <div>
          <Link href="/login">
            <button className={styles.button}>Log-In</button>
          </Link>
          <Link href="/register">
            <button className={styles.button}>Sign-up</button>
          </Link>
        </div>
        ):(
          <></>
        )}
        <div className={styles.icons}>
          {!token ? (
            <></>
          ):(
            <Link href="/user"><FaUser className={styles.icon} /></Link>
          )}
          <Link href="#"><FaShoppingCart className={styles.icon} /></Link>
          <Link href="/myBids"><FaGavel className={styles.icon} /></Link>
          <Link href="#"><FaBell className={styles.icon} /></Link>
        </div>
      </div>

      {/* Barra de búsqueda */}
      <div className={styles.mainHeader}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image src="/logo2.png" alt="Logo" width={50} height={50}  />
          </Link>
          <div className={styles.logoText}>
            <span>Subastas</span>
            <span>Aesthetic</span>
          </div>
        </div>
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <Link href="/myBids">
        <button type="button" className={styles.button} >My Bids</button>
        </Link>
      </div>

      {/* Menú de categorías */}
      <nav className={styles.menuCategories}>
        <Link href="#">Juguetes</Link>
        <Link href="#">Moda</Link>
        <Link href="#">Casa</Link>
        <Link href="#">Deportes</Link>
        <Link href="#">Coleccionismo</Link>
        <Link href="#">Electrodomésticos</Link>
      </nav>
    </header>
  );
}
