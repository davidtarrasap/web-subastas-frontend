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
    const { get, post, put, del } = useApiManager();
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
                const auctionsResponse = await get(`api/subastas/`);
                const auctions = Array.isArray(auctionsResponse.results) ? auctionsResponse.results : [];
                // Obtener pujas para cada subasta
                const bidsPromises = auctions.map(async (auction) => {
                    try {
                        const bidsResponse = await get(`api/subastas/${auction.id}/pujas/`);
                        const auctionBids = Array.isArray(bidsResponse) ? bidsResponse : [];
                        // Filtrar pujas donde el bidder es el usuario autenticado
                        return auctionBids.filter((bid) => bid.bidder === username).map(
                            (bid) => ({...bid,
                                auction: {
                                    id: auction.id,
                                    title: auction.title,
                                    closing_date: auction.closing_date,
                                    status: auction.status,
                                },
                            }));
                    } catch (err) {
                    console.error(`Error al obtener pujas para subasta ${auction.id}:`, err);
                    return [];
                    }
                });
        
                // Esperar todas las solicitudes de pujas
                const bidsArrays = await Promise.all(bidsPromises);
                // Aplanar el array de arrays y eliminar duplicados por id
                const userBids = Array.from(new Map(bidsArrays.flat().map((bid) => [bid.id, bid])).values());
                setBids(userBids);
                console.log("Pujas del usuario:", userBids);
            } catch (error) {
                console.error("Error al obtener las subastas:", error);
                if (error.message.includes("401")) {
                    router.push("/login");
                }
            }
        };
        fetchBids();
    }, [get, setBids, router, token]);

    const handleUpdateBid = (bidId, auctionId) => {
        if (!token) {
            alert("Debes iniciar sesión para modificar una puja.");
            router.push("/login");
            return;
        }
        router.push(`/createBids?auctionId=${auctionId}&bidId=${bidId}`);
    }

    const handleDeleteBid = async (bidId, auctionId) => {
        if (!token) {
            alert("Debes iniciar sesión para eliminar una puja.");
            router.push("/login");
            return;
        }
        try {
          await del(`api/subastas/${auctionId}/pujas/${bidId}/`)
          deleteBid(bidId); // Eliminar del contexto local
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
            <div className={styles.BidList}>
                {bids.length > 0 ? (
                bids.map((bid) => (
                    <div key={bid.id} className={styles.bidItem}>
                    {/* {bid.thumbnail && (<img src={bid.thumbnail} alt={bid.title} className={styles.bidImage} />)} */}
                    <div className={styles.bidDetails}>
                        <h3>{bid.bidder}</h3>
                        <p><strong>Precio inicial:</strong> {bid.bid_price} EUR</p>
                    </div>
                    <div className={styles.bidActions}>
                        <p><strong>Tiempo restante:</strong> {timeLeft(bid.closing_date)}</p>
                        <button onClick={() => handleDeleteBid(bid.id)} className={styles.button}> Delete Bid </button>
                        <button onClick={() => handleUpdateBid(bid.id)} className={styles.button}> Update Bid </button>
                    </div>
                    </div>
                ))
                    ) : (
                <p style={{ color: 'red' }}>No bids created.</p>
                )}
            </div>
        </div>
    );
};

export default MyBids;