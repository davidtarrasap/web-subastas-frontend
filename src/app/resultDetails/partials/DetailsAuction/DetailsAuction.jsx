"use client"
import React from "react"
import { useRouter } from "next/navigation";
//import styles from "@/app/resultDetails/page.module.css";
import { useState } from "react";
//import { Typography } from "@mui/material";
import styles from "./styles.module.css";
import { Button, Typography } from "@mui/material";
import { useComment } from "@/context/commentContext";
import { useApiManager } from "@/hooks/useApiManager";
import CommentsList from "@/app/resultDetails/partials/CommentsList/CommentsList"; 


export default function AuctionDetails({auction}) {
    console.log(auction)
    const router = useRouter();
    //const {comments, addComment, updateComment, deleteComment } = useComment();

    const handlePlaceBid = () => {
        router.push(`/createBids?id=${auction.id}`);
    };  
    
    const handleViewBids = () => {
        router.push(`/auctionBids?id=${auction.id}`);
    }

    const handlePlaceComment = () => {
        router.push(`/createComment?id=${auction.id}`);
    }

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



    return (
        <div className={styles.container}>
            <div className={styles.infoSection}>
                <Typography variant="h4">{auction.title}</Typography>
                <Typography variant="body1" className={styles.description}>
                {auction.description}
                </Typography>
                <Typography variant="h6">
                Última puja: {auction.highest_bid ? auction.highest_bid : auction.price}$
                </Typography>
                <Typography variant="body2" className={styles.timeLeft}>
                Time Left: {timeLeft(auction.closing_date)}
                </Typography>
                <Button
                variant="contained"
                color="primary"
                onClick={handlePlaceBid}
                disabled={timeLeft(auction.closing_date) === "Auction closed"}
                className={styles.bidButton}
                >
                Pujar
                </Button>
                <Button
                variant="contained"
                color="primary"
                onClick={handleViewBids}
                disabled={timeLeft(auction.closing_date) === "Auction closed"}
                className={styles.bidButton}
                >
                Ver Pujas
                </Button>

                <Button
                variant="contained"
                color="primary"
                className={styles.bidButton}
                onClick={handlePlaceComment}
                >
                Poner Comentario    
                </Button>

                <Typography variant="h6">Comentarios:</Typography>
                <CommentsList auctionId={auction.id} />

            </div>
            <div className={styles.imageSection}>
                {auction.thumbnail && (
                <img src={auction.thumbnail} alt={auction.title} className={styles.mainImage} />
                )}
            </div>
        </div>
    );
}
