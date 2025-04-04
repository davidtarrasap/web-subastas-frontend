"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import styles from "./styles.module.css"
import { useBid } from "@/context/bidContext"
import { useApiManager } from '@/hooks/useApiManager';
import { API_URL } from "@/hooks/useApiManager";

const MyBids = () => {
    const router = useRouter();
    const { bids, setBid, deleteBid } = useBid(); // bids, setBids, deleteBid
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
                    const data = await get(`subastas/${id}/pujas`);
                    console.log("Subastas obtenidas:", data.results);
                    setBid(data.results);
                } catch (error) {
                    console.error("Error al obtener las pujas:", error);
                }
            };
            fetchBids();
        }
        
    }, [get, setBid, token]);

    const handleCreateBid = () => {
        if (!token) {
            alert("Debes iniciar sesión para crear una puja.");
            router.push("/login");
            return;
        }
        router.push("/createBids")
    }

    const handleUpdateBid = (id) => {
        if (!token) {
            alert("Debes iniciar sesión para modificar una puja.");
            router.push("/login");
            return;
        }
        router.push(`/createBids?id=${id}`)
    }

    const handleDeleteBid = async (id) => {
        if (!token) {
            alert("Debes iniciar sesión para eliminar una puja.");
            router.push("/login");
            return;
        }
        try {
          const response = await fetch(`${API_URL}subastas/${id}/pujas`, {
            method: "DELETE",
            headers: {
                // "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            }
          });
          if (!response.ok) {
            throw new Error("Error al eliminar la puja");
          }
          deleteBid(id); // Eliminar del contexto local
          alert("Puja eliminada");
        } catch (error) {
          console.error("Error:", error);
          alert("Hubo un problema al eliminar la puja");
        }
    };
    
    if (!token) return null;

    return (
        <div>
            <h2>My Bids</h2>
            <button onClick={handleCreateBid} className={styles.button}>Crear Puja</button>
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
                        <button onClick={() => handleDeleteBid(bid.id)} className={styles.button}> Delete Auction </button>
                        <button onClick={() => handleUpdateBid(bid.id)} className={styles.button}> Update Auction </button>
                    </div>
                    </div>
                ))
                    ) : (
                <p>No Auctions created.</p>
                )}
            </div>
        </div>
    );
};

export default MyBids;