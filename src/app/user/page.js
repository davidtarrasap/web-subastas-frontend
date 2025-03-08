import React from "react";
import UserDetails from "@/components/DetailsUser/UserDetails";
import HeaderSimple from "@/components/Header/headerSimple";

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
