import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Layout from "./Layout.jsx";
import "./index.css";

// Lazy load pages
const Home = lazy(() => import("./pages/Home.jsx"));
const AboutUs = lazy(() => import("./pages/AboutUs.jsx"));
const ContactUs = lazy(() => import("./pages/ContactUs.jsx"));
const NewsEvents = lazy(() => import("./pages/News&Event.jsx"));
const Sustainability = lazy(() => import("./pages/Sustainability.jsx"));
const Industry = lazy(() => import("./pages/Industry.jsx"));
const IndustriesCards = lazy(() => import("./components/IndustriesCards.jsx"));
const IndustryDetail = lazy(() => import("./pages/IndustryDetail.jsx"));

// Fallback loader
const Loader = () => (
  <div className="w-full h-screen flex items-center justify-center text-xl secondary-fontfont-semibold">
    Loading...
  </div>
);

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
