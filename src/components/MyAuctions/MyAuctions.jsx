"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import styles from "./styles.module.css"
import { useBids } from "@/context/BidContext"
import { useApiManager } from '@/hooks/useApiManager';
import { API_URL } from "@/hooks/useApiManager";

const MyAuctions = () => {
    const router = useRouter();
    const { bids, setBids, deleteBid } = useBids();
    const { get } = useApiManager();
    const [token, setToken] = useState(null);
    useEffect(() => {
    const sessionToken = sessionStorage.getItem("accessToken");
    setToken(sessionToken);
    if (!sessionToken) {
        router.push("/login");
    }
    }, [router]);

    // Obtener las subastas del backend al montar el componente
    useEffect(() => {
        if (token) {
            const fetchBids = async () => {
                try {
                    const data = await get("subastas/");
                    console.log("Subastas obtenidas:", data.results);
                    setBids(data.results);
                } catch (error) {
                    console.error("Error al obtener las subastas:", error);
                }
            };
            fetchBids();
        }
        
    }, [get, setBids, token]);

    const handleCreateBid = () => {
        if (!token) {
            alert("Debes iniciar sesión para crear una subasta.");
            router.push("/login");
            return;
        }
        router.push("/createBids")
    }

    const handleCreateAuction = () => {
        if (!token) {
            alert("Debes iniciar sesión para crear una subasta.");
            router.push("/login");
            return;
        }
        router.push("/createAuctions")
    }

    const handleUpdateAuction = (id) => {
        if (!token) {
            alert("Debes iniciar sesión para modificar una subasta.");
            router.push("/login");
            return;
        }
        router.push(`/createAuctions?id=${id}`)
    }

    const handleDeleteAuction = async (id) => {
        if (!token) {
            alert("Debes iniciar sesión para eliminar una subasta.");
            router.push("/login");
            return;
        }
        try {
          const response = await fetch(`${API_URL}subastas/${id}`, {
            method: "DELETE",
            headers: {
                // "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
          });
          if (!response.ok) {
            throw new Error("Error al eliminar la subasta");
          }
          deleteBid(id); // Eliminar del contexto local
          alert("Subasta eliminada");
        } catch (error) {
          console.error("Error:", error);
          alert("Hubo un problema al eliminar la subasta");
        }
      };

    const timeLeft = (fechaCierre) => {
        const now = new Date();
        const endDate = new Date(fechaCierre);
        const diff = endDate - now;

        if (diff <= 0) return "Bid closed";

        const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        const diffHours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const diffMinutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        return `${diffDays}d ${diffHours}h ${diffMinutes}m`;
    };

    if (!token) return null;

    return (
        <div>
            <h2>My Bids</h2>
            <button onClick={handleCreateAuction} className={styles.button}>Crear Subasta</button>
            <div className={styles.BidList}>
                {bids.length > 0 ? (
                bids.map((bid) => (
                    <div key={bid.id} className={styles.bidItem}>
                    {bid.thumbnail && (<img src={bid.thumbnail} alt={bid.title} className={styles.bidImage} />)}
                    <div className={styles.bidDetails}>
                        <h3>{bid.title}</h3>
                        <p>{bid.description}</p>
                        <p><strong>Precio inicial:</strong> {bid.price} EUR</p>
                    </div>
                    <div className={styles.bidActions}>
                        <p><strong>Tiempo restante:</strong> {timeLeft(bid.closing_date)}</p>
                        <button onClick={() => handleDeleteAuction(bid.id)} className={styles.button}> Delete Auction </button>
                        <button onClick={() => handleUpdateAuction(bid.id)} className={styles.button}> Update Auction </button>
                        <button onClick={() => handleCreateBid(bid.id)} className={styles.button}> Make Bid </button>
                    </div>
                    </div>
                ))
                    ) : (
                <p>No bids created.</p>
                )}
            </div>
        </div>
    );
};

export default MyAuctions;