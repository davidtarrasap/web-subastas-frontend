"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeaderSimple from "@/components/Header/HeaderLR";
import UserDetails from "@/components/DetailsUser/UserDetails";

const UserPage = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setError("No se encontró el token, por favor inicie sesión.");
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/users/profile/",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            setError("Token expirado, por favor inicie sesión nuevamente.");
            router.push("/login");
            return;
          }
          const errorData = await response.json();
          throw new Error(
            errorData.detail || "Error al obtener los datos del usuario."
          );
        }

        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.error("Error:", error.message);
        setError(error.message);
      }
    };

    fetchUserData();
  }, [router]);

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
