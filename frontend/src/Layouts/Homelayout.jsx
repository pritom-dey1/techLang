import React from "react";
import Navbar from "../Components/Global/Navbar";
import { Outlet } from "react-router";
import Footer from "../Components/Global/Footer";

const Homelayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Homelayout;
