"use client";

import { createContext, useState, useContext } from "react";

const AuctionsContext = createContext();

export const AuctionsProvider = ({ children }) => {
  const [auction, setAuction] = useState([]);

  const addAuction = (newAuction) => {
    setBids((prevAuctions) => [...prevAuctions, newAuction]);
  };

  const deleteAuction = (id) => {
    setBids((prevAuctions) =>
      prevAuctions.filter((auction) => auction.id !== id)
    );
  };

  return (
    <AuctionsContext.Provider
      value={{ auction, addAuction, deleteAuction, setAuction }}
    >
      {children}
    </AuctionsContext.Provider>
  );
};

export function useAuction() {
  return useContext(BidsContext);
}
