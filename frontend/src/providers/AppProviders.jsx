import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import AuthProvider from "../contexts/AuthContext";
import ProfileProvider from "../contexts/ProfileContext";
import BookingProvider from "../contexts/BookingContext";
import BarberProvider from "../contexts/BarberContext";
import AdminProvider from "../contexts/AdminContext";
import ReviewProvider from "../contexts/ReviewContext";
import ServiceProvider from "../contexts/ServiceContext";

const AppProviders = ({ children }) => (
  <HelmetProvider>
    <BrowserRouter>
      <AuthProvider>
        <ProfileProvider>
          <BookingProvider>
            <BarberProvider>
              <AdminProvider>
                <ReviewProvider>
                  <ServiceProvider>
                    <Toaster
                      position="top-center"
                      reverseOrder={false}
                      gutter={12}
                      containerStyle={{
                        top: 90,
                        left: 16,
                        right: 16,
                        zIndex: 99999,
                      }}
                      toastOptions={{
                        duration: 3500,
                        style: {
                          maxWidth: "500px",
                          width: "100%",
                          background: "#1f2937",
                          color: "#ffffff",
                          border: "1px solid rgba(255,255,255,0.08)",
                          borderRadius: "16px",
                          padding: "14px 18px",
                          fontSize: "15px",
                          boxShadow:
                            "0 20px 40px rgba(0,0,0,.35)",
                        },
                        success: {
                          style: {
                            background: "#14532d",
                          },
                        },
                        error: {
                          style: {
                            background: "#7f1d1d",
                          },
                        },
                      }}
                    />

                    {children}
                  </ServiceProvider>
                </ReviewProvider>
              </AdminProvider>
            </BarberProvider>
          </BookingProvider>
        </ProfileProvider>
      </AuthProvider>
    </BrowserRouter>
  </HelmetProvider>
);

export default AppProviders;