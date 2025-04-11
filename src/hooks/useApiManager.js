import { useCallback } from "react";

export const API_URL = "http://localhost:8000/";

export const useApiManager = () => {
  const getAuthToken = () => localStorage.getItem("accessToken");

  const get = useCallback(async (subdomain, params) => {
    const url = new URL(`${API_URL}${subdomain}`);
    if (params) {
      Object.keys(params).forEach((key) => {
        url.searchParams.append(key, params[key]);
      });
    }
    const response = await fetch(url);
    const data = await response.json();
    return data;
  }, []);

  const post = useCallback(async (subdomain, body) => {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}${subdomain}`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    return data;
  }, []);

  const put = useCallback(async (subdomain, body) => {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}${subdomain}`, {
      method: "PUT",
      body,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    return data;
  }, []);

  const del = useCallback(async (subdomain, body) => {
    const token = getAuthToken();
    const response = await fetch(`${API_URL}${subdomain}`, {
      method: "DELETE",
      body,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    return data;
  }, []);

  return { get, post, put, del };
};
