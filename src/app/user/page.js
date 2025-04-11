"use client";

import React, { useEffect, useState } from "react";
import HeaderSimple from "@/components/Header/HeaderLR";
import UserDetails from "@/components/DetailsUser/UserDetails";

const UserPage = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      setError("No se encontró token. Inicia sesión.");
      return;
    }
    fetch("http://127.0.0.1:8000/api/users/profile/", {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener los datos del usuario.");
        }
        return response.json();
      })
      .then((data) => {
        setUserData(data);
      })
      .catch((err) => {
        console.error("Error:", err.message);
        setError(err.message);
      });
  }, []);

  return (
    <>
      <HeaderSimple />
      <div>
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {userData ? (
          <UserDetails
            name={`${userData.first_name || ""} ${
              userData.last_name || ""
            }`.trim()}
            mail={userData.email}
            address={`${userData.locality}, ${userData.municipality}`}
          />
        ) : (
          !error && <p>Cargando información del usuario...</p>
        )}
      </div>
    </>
  );
};

export default UserPage;
