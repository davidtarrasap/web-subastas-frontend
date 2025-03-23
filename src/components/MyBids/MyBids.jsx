"use client";
import React from 'react';
import { useRouter } from "next/navigation";
import styles from "./styles.module.css"

import { useBids } from "@/context/BidContext"

const MyBids = () => {
    const router = useRouter();
    const { bids, deleteBid } = useBids();

    const handleCreateAuction = () => {
        router.push("/createBids")
    }

    const handleUpdateBid = (id) => {
        router.push(`/createBids?id=${id}`)
    }

    const handleDeleteBid = (id) => {
        deleteBid(id);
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

    return (
        <div>
            <h2>My Bids</h2>
            <button onClick={handleCreateAuction} className={styles.button}>Crear Subasta</button>
            <div className={styles.BidList}>
                {bids.length > 0 ? (
                bids.map((bid) => (
                    <div key={bid.id} className={styles.bidItem}>
                    {bid.imagen && (<img src={bid.imagen} alt={bid.nombre} className={styles.bidImage} />)}
                    <div className={styles.bidDetails}>
                        <h3>{bid.nombre}</h3>
                        <p>{bid.descripcion}</p>
                        <p><strong>Precio inicial:</strong> {bid.precioInicial} EUR</p>
                    </div>
                    <div className={styles.bidActions}>
                        <p><strong>Tiempo restante:</strong> {timeLeft(bid.fechaCierre)}</p>
                        <button onClick={() => handleDeleteBid(bid.id)} className={styles.button}> Delete Bid </button>
                        <button onClick={() => handleUpdateBid(bid.id)} className={styles.button}> Update Bid </button>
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

export default MyBids;