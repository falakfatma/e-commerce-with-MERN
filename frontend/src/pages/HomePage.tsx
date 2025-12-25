import React from "react";
import toast from "react-hot-toast";
import Navbar from "../components/NavbarComponent";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";

function HomePage() {
  return (
    <>
      {/* Top */}
      <Navbar />
      {/* Side  */}
      <div className="flex w-[70%] relative left-70 mt-10">
        <Card />
      </div>
      <div className="w-[20%] absolute left-0 top-15 bottom-0 mt-0 ">
        <Sidebar />
      </div>
      {/* card  */}
    </>
  );
}

export default HomePage;
