"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "@/components/Login/styles.module.css";

import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';


const login = async (user, pass) => {
  try {
    const response = await fetch(
      "https://das-p2-backend.onrender.com/api/users/login/",
      {
        method: "POST",
        body: JSON.stringify({
          username: user,
          password: pass,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      }
    );
    if (!response.ok) {
      throw new Error("Error en la autenticación");
    }

    const tokenData = response.json();
    localStorage.setItem("accessToken", tokenData.access);
    localStorage.setItem("refreshToken", tokenData.refresh);

    return tokenData;
  } catch (error) {
    console.error("Error en la autenticación:", error);
    return null;
  }
};



export default function FormLogin() {

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const user = data.get("user");
    const passwd = data.get("passwd");
    login(user, passwd);
    // console.log({ user, passwd });
  };



  return (

    <form onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor="email">Correo Electrónico</label>
      <TextField id="email" type="email" name = "email" label="Required" placeholder="Introduce tu correo electrónico" required />

      <label htmlFor="user">Usuario</label>
      <TextField id="user" type="text"  name="user" label="Required" placeholder="Introduce tu usuario" required/>
      
      <label htmlFor="passwd">Password</label>
      <TextField id="passwd" type="password"  name="passwd" label="Password" autoComplete="current-password" placeholder="Introduce tu contraseña" required/>

      <button type="submit" className={styles.button}>LogIn</button>
    </form>
  );
}
