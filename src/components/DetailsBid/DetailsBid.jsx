import React from "react"
import styles from "@/app/resultDetails/page.module.css";
import { useState } from "react";
import { Typography } from "@mui/material";

export default function BidDetails({auction}) {
    const [currentPrice, setCurrentPrice] = useState(auction.ultimaOferta)
    // const [mainImage, setMainImage] = useState(auction.imagenes[0] || "");

    const placeBid = () => {
        setCurrentPrice((prevPrice) => prevPrice + 10);
        alert("¡Puja realizada!")
    };

    const addToCart = () => {
        alert("¡Producto añadido al carrito!")
    };

    const addToList = () => {
        alert("¡Producto añadido a la lista!")
    };

    return(
        // <div class={styles.container}>
        //     <Typography variant="h4">{auction.nombre}</Typography>
        //     <div className={styles.imageGallery}>
        //         <img src={mainImage} alt="Auction Item" className={styles.mainImage} />
        //         <div className={styles.thumbnailContainer}>
        //         {auction.imagenes.map((img, index) => (
        //             <img
        //             key={index}
        //             src={img}
        //             alt={`Thumbnail ${index}`}
        //             className={styles.thumbnail}
        //             onClick={() => setMainImage(img)}
        //             />
        //         ))}
        //     </div>
        // </div>
        <div className={styles.container}>
        <Typography variant="h4">{auction.nombre}</Typography>
        <Typography variant="body1">{auction.descripcion}</Typography>
        <Typography variant="h6">Last offer: {currentPrice}$</Typography>

        <div className={styles.bidButtons}>
            <button variant="contained" color = "primary" onClick={placeBid}>Pujar + 10$</button>
            <button variant="contained" color = "primary" onClick={addToCart}>Añadir al carrito</button>
            <button variant="contained" color = "primary" onClick={addToList}>Añadir a la lista</button>
        </div> 
        </div>
    );
}


   