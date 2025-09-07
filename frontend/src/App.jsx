import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900">
        {/* Make Navbar floating/sticky at the top */}
        <div className="sticky top-0 z-50">
          <Navbar />
        </div>
        <div className="flex-1 ">
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
}

export default App;
