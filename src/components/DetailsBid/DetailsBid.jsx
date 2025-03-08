import React from "react"
import subastasData from "@/data/subastas.json";
import { TextField, Typography } from "@mui/material";
import "@/app/resultDetails/page.module.css"

const BidDetails = ({titulo,descripcion,precioInicial,ultimaOferta,fechaCierre,categoria,imagen, timeLeft, state}) => {
    return (
        <div class="auction-details">
            <h2h>{titulo}</h2h>
            <p class="product-condition"><strong>Estado:</strong> {state}</p>
            <p class="product-description"><strong>Descripción:</strong> {descripcion}</p>
            
            <div class="price-section">
                <p class="price" data-label="Precio Inicial:">{price}</p>
                <p class="price" data-label="Última Oferta:">{ultimaOferta}</p>
                <p class="time-left">Tiempo Restante: <strong>{timeLeft}</strong></p>
            </div>

            <div class="action-buttons">
                <button class="button">Pujar</button>
                <button class="button">Añadir al carrito</button>
                <button class="button">Añadir a la lista</button>
            </div>

            <div class="extra-info">
                <p><strong>Envíos:</strong> Disponible en toda Europa</p>
                <p><strong>Entrega:</strong> 3-5 días hábiles</p>
                <p><strong>Pagos:</strong> Tarjeta de crédito, PayPal</p>
            </div>
        
        </div>
    );
};

export default BidDetails;