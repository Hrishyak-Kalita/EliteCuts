import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { HelmetProvider } from "react-helmet-async";

import App from "./App";

import "./index.css";

import AuthProvider from "./context/AuthContext";

import { Toaster } from "react-hot-toast";
import ProfileProvider from "./context/ProfileContext";
import BookingProvider from "./context/BookingContext";
import BarberProvider from "./context/BarberContext";
import AdminProvider from "./context/AdminContext";
import ReviewProvider from "./context/ReviewContext";
import ServiceProvider from "./context/ServiceContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AuthProvider>
          <ProfileProvider>
            <BookingProvider>
              <BarberProvider>
                <AdminProvider>
                  <ReviewProvider>
                    <ServiceProvider>
                      <Toaster position="top-right" />

                      <App />
                    </ServiceProvider>
                  </ReviewProvider>
                </AdminProvider>
              </BarberProvider>
            </BookingProvider>
          </ProfileProvider>
        </AuthProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
);
