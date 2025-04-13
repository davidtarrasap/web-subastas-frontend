"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from "next/navigation";
import styles from "./styles.module.css"
import { useBid } from "@/context/bidContext"
import { useApiManager } from '@/hooks/useApiManager';
import { API_URL } from "@/hooks/useApiManager";

const MyBids = () => {
    const router = useRouter();
    const { bids, setBids, deleteBid } = useBid(); 
    const { get } = useApiManager();

    const [token, setToken] = useState(null);
    useEffect(() => {
    const sessionToken = localStorage.getItem("accessToken");
    setToken(sessionToken);
    if (!sessionToken) {
        router.push("/login");
    }
    }, [router]);

    // Obtener las subastas del backend al montar el componente
    useEffect(() => {
        const fetchBids = async () => {
            if (!token) return;
            try {
                const auctions = await get(`api/subastas/`);
                const auctionsList = Array.isArray(auctions.results) ? auctions.results : [];
    
                const userBids = [];
                for (const auction of auctionsList) {
                    try {
                        const bidResponse = await get(`api/subastas/${auction.id}/pujas/`);
                        const auctionsBids = Array.isArray(bidResponse.results) ? bidResponse.results : [];
                        // filtramos por las pujas del usuario
                        const userBids = auctionsBids.filter(bid => bid.user_id === localStorage.getItem("userId"));
                        userBids.push(...userBids);
                    } catch (error) {
                        console.error(`Error fetching bids for auction ${auction.id}:`, error);
                    }
                }
                setBids(userBids);
                console.log("Pujas obtenidas:", userBids);
    
            } catch (error) {
                console.error("Error al obtener las subastas:", error);
                if (error.message.includes("401")) {
                    router.push("/login");
                }
            }
        };
        fetchBids();
    }, [get, setBids, router, token]);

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
          await del(`api/subastas/${id}/pujas/`)
          deleteBid(id); // Eliminar del contexto local
          alert("Puja eliminada");
        } catch (error) {
          console.error("Error:", error);
          alert("Hubo un problema al eliminar la puja");
        }
    };

    const timeLeft = (fechaCierre) => {
        const now = new Date();
        const endDate = new Date(fechaCierre);
        const diff = endDate - now;

        if (diff <= 0) return "Auction closed";

        const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        const diffHours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const diffMinutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        return `${diffDays}d ${diffHours}h ${diffMinutes}m`;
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
                        <button onClick={() => handleDeleteBid(bid.id)} className={styles.button}> Delete Bid </button>
                        <button onClick={() => handleUpdateBid(bid.id)} className={styles.button}> Update Bid </button>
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