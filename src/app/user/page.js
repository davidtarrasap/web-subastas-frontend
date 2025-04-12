"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeaderSimple from "@/components/Header/HeaderLR";
import UserDetails from "@/components/DetailsUser/UserDetails";
import { useApiManager } from "@/hooks/useApiManager";
import { API_URL } from "@/hooks/useApiManager";
import styles from "./page.module.css";

const UserPage = () => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { get } = useApiManager();

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setError("No se encontró el token, por favor inicie sesión.");
        router.push("/login");
        return;
      }

      try {
        const response = await get(`api/users/profile/`);
        setUserData(response);
      } catch (error) {
        console.error("Error:", error.message);
        setError(error.message);
      }
    };

    fetchUserData();
  }, [router, get]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    router.push("/login");
  };

  const handleChangePassword = () => {
    router.push("/changePassword"); // change-password
  };

  return (
    <>
      <HeaderSimple />
      <div>
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        {userData ? (
          <div>
            <UserDetails
              name={`${userData.first_name || ""} ${
                userData.last_name || ""
              }`.trim()}
              mail={userData.email}
              address={`${userData.locality}, ${userData.municipality}`}
            />
            <div className={styles.detailsContainer}>
              <button onClick={handleChangePassword} className={styles.button}>
                Change password
              </button>
            </div>
          </div>
        ) : (
          !error && <p>Cargando información del usuario...</p>
        )}
      </div>
    </>
  );
};

export default UserPage;
