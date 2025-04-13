"use client";

import { createContext, useState, useContext } from "react";

const AuctionsContext = createContext();

export const AuctionsProvider = ({ children }) => {
  const [auctions, setAuctions] = useState([]);

  const addAuction = (newAuction) => {
    setAuction((prevAuctions) => {
      if (prevAuctions.some((auction) => auction.id === newAuction.id)) {
        return prevAuctions.map((auction) =>
          auction.id === newAuction.id ? newAuction : auction
        );
      }
      return [...prevAuctions, newAuction];
    });
  };

  const updateAuction = (updatedAuction) => {
    setAuction((prevAuctions) =>
      prevAuctions.map((auction) =>
        auction.id === updatedAuction.id ? updatedAuction : auction
      )
    );
  };

  const deleteAuction = (id) => {
    setAuction((prevAuctions) =>
      prevAuctions.filter((auction) => auction.id !== id)
    );
  };

  const setAuction = (newAuctions) => {
    setAuctions(newAuctions);
  };

  return (
    <AuctionsContext.Provider
      value={{ auctions, addAuction, updateAuction, deleteAuction, setAuction }}
    >
      {children}
    </AuctionsContext.Provider>
  );
};

export function useAuction() {
  return useContext(AuctionsContext);
}
