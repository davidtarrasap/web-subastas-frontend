import React from "react";
import UserDetails from "@/components/DetailsUser/UserDetails";
import HeaderSimple from "@/components/Header/HeaderSimple";

const App = () => {
  return (
    <>
      <HeaderSimple />
      <div>
        <UserDetails />
      </div>
    </>
  );
};

export default App;
