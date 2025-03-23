"use client";
import React from 'react';
import { useRouter } from "next/navigation";
import styles from "./styles.module.css"

const MyBids = () => {
    const router = useRouter();
    const handleCreateAuction = () => {
        router.push("/createBids")
    }
    return (
        <div>
            <button onClick={handleCreateAuction} className={styles.button}>Crear Subasta</button>
        </div>
    );
};

export default MyBids;