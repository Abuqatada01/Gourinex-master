<<<<<<< HEAD
import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
=======
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Layout from "./Layout.jsx";
<<<<<<< HEAD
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
=======
import Home from "./pages/Home.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import NewsEvents from "./pages/News&Event.jsx";
import Sustainability from "./pages/Sustainability.jsx";
import Industry from "./pages/Industry.jsx";
import IndustriesCards from "./components/IndustriesCards.jsx";
import IndustryDetail from "./pages/IndustryDetail.jsx";
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
<<<<<<< HEAD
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
=======
      <Route path="" element={<Home />} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/industry" element={<Industry />} />
      <Route path="/sustainability" element={<Sustainability />} />
      <Route path="/news-&-events" element={<NewsEvents />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/industrys" element={<IndustriesCards />} />
      <Route path="/industry/:slug" element={<IndustryDetail />} />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
