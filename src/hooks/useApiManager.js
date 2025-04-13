import { useCallback } from "react";

// export const API_URL = "http://localhost:8000/";
export const API_URL = "https://backend-app-aesthetic-3.onrender.com/";

const getHeaderWithAuth = () => {
  const token = localStorage.getItem("accessToken");

  let headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const useApiManager = () => {
  const get = useCallback(async (subdomain, params) => {
    const url = new URL(`${API_URL}${subdomain}`);
    if (params) {
      Object.keys(params).forEach((key) => {
        url.searchParams.append(key, params[key]);
      });
    }
    const response = await fetch(url, {
      method: "GET",
      headers: getHeaderWithAuth(),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  }, []);

  const post = useCallback(async (subdomain, body) => {
    const response = await fetch(`${API_URL}${subdomain}`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: getHeaderWithAuth(),
    });
    const data = await response.json();
    return data;
  }, []);

  const put = useCallback(async (subdomain, body) => {
    const response = await fetch(`${API_URL}${subdomain}`, {
      method: "PUT",
      body: JSON.stringify(body),
      headers: getHeaderWithAuth(),
    });
    const data = await response.json();
    return data;
  }, []);

  const del = useCallback(async (subdomain, body) => {
    const response = await fetch(`${API_URL}${subdomain}`, {
      method: "DELETE",
      // body: JSON.stringify(body),
      headers: getHeaderWithAuth(),
    });
    const data = await response.json();
    return data;
  }, []);

  return { get, post, put, del };
};
