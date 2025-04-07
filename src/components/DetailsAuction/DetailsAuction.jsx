"use client"
import React from "react"
import { useRouter } from "next/navigation";
import styles from "@/app/resultDetails/page.module.css";
import { useState } from "react";
import { Typography } from "@mui/material";

export default function AuctionDetails({auction}) {
    const router = useRouter();
    const [currentPrice, setCurrentPrice] = useState(auction.price)

    const handlePlaceBid = () => {
        router.push(`/createBid?id=${auction.id}`);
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

    return(
        <div className={styles.container}>
        <Typography variant="h4">{auction.title}</Typography>
        <Typography variant="body1">{auction.description}</Typography>
        <Typography variant="h6">Last offer: {auction.price}$</Typography>
        <Typography variant="body2" className={styles.timeLeft}>
            Time Left: {timeLeft(auction.closing_date)}
        </Typography>
        {auction.thumbnail && (
            <img src={auction.thumbnail} alt={auction.title} className={styles.mainImage} />
        )}

        <div className={styles.bidButtons}>
            <button variant="contained" color = "primary" onClick={handlePlaceBid} disabled={timeLeft(auction.closing_date) === "Auction closed"}>Pujar</button>
        </div> 
        </div>
    );
}


   