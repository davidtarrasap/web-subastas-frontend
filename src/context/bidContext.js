"use client";

import { createContext, useState, useContext } from "react";

const BidsContext = createContext();

export const BidsProvider = ({ children }) => {
  const [bid, setBid] = useState([]);

  const addBid = (newBid) => {
    setBids((prevBids) => [...prevBids, newBid]);
  };

  const deleteBid = (id) => {
    setBids((prevBids) => prevBids.filter((bid) => bid.id !== id));
  };

  return (
    <BidsContext.Provider value={{ bid, addBid, deleteBid, setBid }}>
      {children}
    </BidsContext.Provider>
  );
};

export function useBid() {
  return useContext(BidsContext);
}
