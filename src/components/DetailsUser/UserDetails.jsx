"use client";

import { useEffect, useState } from "react";
import subastasData from "@/data/subastas.json";
import { TextField, Typography } from "@mui/material";
import "@/app/user/page.module.css"

const UserDetails = ({ name, mail, address }) => {
    return (
        <div className="{styles.userDetailsContainer}">
            <div className="{styles.detailsContainer}">
                <h2 className="{styles.userName}">{name}</h2>
                <p className="{styles.userMail}">{mail}</p>
                <p className="{styles.userAddress}">{address}</p>
            </div>

        </div>
    )
}

export default UserDetails;