import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Layout from "./Layout.jsx";
import Home from "./pages/Home.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import NewsEvents from "./pages/News&Event.jsx";
import Sustainability from "./pages/Sustainability.jsx";
import Industry from "./pages/Industry.jsx";
import IndustriesCards from "./components/IndustriesCards.jsx";
import IndustryDetail from "./pages/IndustryDetail.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/industry" element={<Industry />} />
      <Route path="/sustainability" element={<Sustainability />} />
      <Route path="/news-&-events" element={<NewsEvents />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/industrys" element={<IndustriesCards />} />
      <Route path="/industry/:slug" element={<IndustryDetail />} />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
