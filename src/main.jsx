import React, { Suspense, lazy } from "react";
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
import { Loader } from "lucide-react";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route
        index
        element={
          <Suspense fallback={<Loader />}>
            <Home />
          </Suspense>
        }
      />
      <Route
        path="/about-us"
        element={
          <Suspense fallback={<Loader />}>
            <AboutUs />
          </Suspense>
        }
      />
      <Route
        path="/industry"
        element={
          <Suspense fallback={<Loader />}>
            <Industry />
          </Suspense>
        }
      />
      <Route
        path="/sustainability"
        element={
          <Suspense fallback={<Loader />}>
            <Sustainability />
          </Suspense>
        }
      />
      <Route
        path="/news-&-events"
        element={
          <Suspense fallback={<Loader />}>
            <NewsEvents />
          </Suspense>
        }
      />
      <Route
        path="/contact"
        element={
          <Suspense fallback={<Loader />}>
            <ContactUs />
          </Suspense>
        }
      />
      <Route
        path="/industrys"
        element={
          <Suspense fallback={<Loader />}>
            <IndustriesCards />
          </Suspense>
        }
      />
      <Route
        path="/industry/:slug"
        element={
          <Suspense fallback={<Loader />}>
            <IndustryDetail />
          </Suspense>
        }
      />
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
