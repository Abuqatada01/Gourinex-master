import React from "react";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function Layout() {
  return (
    <>
<<<<<<< HEAD
      {/* <Navbar /> */}
      <Outlet />
      {/* <Footer /> */}
=======
      <Navbar />
      <Outlet />
      <Footer />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </>
  );
}

export default Layout;
