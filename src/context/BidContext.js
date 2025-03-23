"use client";

import { createContext, useState, useContext } from "react";
const BidsContext = createContext();

// export const useBids = () => useContext(BidsContext);

export const BidsProvider = ({ children }) => {
  const [bids, setBids] = useState([]);

  const addBid = (newBid) => {
    setBids((prevBids) => [...prevBids, newBid]);
  };

  const deleteBid = (id) => {
    setBids((prevBids) => prevBids.filter((bid) => bid.id !== id));
  };

  return (
    <BidsContext.Provider value={{ bids, addBid, deleteBid }}>
      {children}
    </BidsContext.Provider>
  );
};

export function useBids() {
  return useContext(BidsContext);
}
