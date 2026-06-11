import { Routes, Route } from "react-router-dom";

// PUBLIC PAGES

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Team from "./pages/public/Team";
import Gallery from "./pages/public/Gallery";
import Contact from "./pages/public/Contact";
import BookAppointment from "./pages/public/BookAppointment";

// AUTH PAGES

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// USER PAGES

import UserDashboard from "./pages/user/UserDashboard";
import UpcomingBookings from "./pages/user/UpcomingBookings";
import CompletedBookings from "./pages/user/CompletedBookings";
import Profile from "./pages/user/Profile";

// BARBER PAGES

import BarberDashboard from "./pages/barber/BarberDashboard";
import AssignedTasks from "./pages/barber/AssignedTasks";
import CompletedTasks from "./pages/barber/CompletedTasks";
import BarberProfile from "./pages/barber/BarberProfile";
import BarberEarnings from "./pages/barber/BarberEarnings";
import BarberSchedule from "./pages/barber/BarberSchedule";

// ADMIN PAGES

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageBarbers from "./pages/admin/ManageBarbers";
import ManageServices from "./pages/admin/ManageServices";
import Analytics from "./pages/admin/Analytics";
import AdminOperations from "./pages/admin/AdminOperations";

// PROTECTED ROUTES

import ProtectedRoute from "./components/protected/ProtectedRoute";

import AdminRoute from "./components/protected/AdminRoute";

import BarberRoute from "./components/protected/BarberRoute";

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/services" element={<Services />} />

      <Route path="/team" element={<Team />} />

      <Route path="/gallery" element={<Gallery />} />

      <Route path="/contact" element={<Contact />} />

      <Route
        path="/book-appointment/:serviceId"
        element={
          <ProtectedRoute>
            <BookAppointment />
          </ProtectedRoute>
        }
      />

      {/* AUTH ROUTES */}

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      {/* USER ROUTES */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/upcoming-bookings"
        element={
          <ProtectedRoute>
            <UpcomingBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/completed-bookings"
        element={
          <ProtectedRoute>
            <CompletedBookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* BARBER ROUTES */}

      <Route
        path="/barber-dashboard"
        element={
          <BarberRoute>
            <BarberDashboard />
          </BarberRoute>
        }
      />

      <Route
        path="/assigned-tasks"
        element={
          <BarberRoute>
            <AssignedTasks />
          </BarberRoute>
        }
      />

      <Route
        path="/completed-tasks"
        element={
          <BarberRoute>
            <CompletedTasks />
          </BarberRoute>
        }
      />

      <Route
        path="/barber-profile"
        element={
          <BarberRoute>
            <BarberProfile />
          </BarberRoute>
        }
      />
      <Route
        path="/barber-earnings"
        element={
          <BarberRoute>
            <BarberEarnings />
          </BarberRoute>
        }
      />

      <Route
        path="/barber-schedule"
        element={
          <BarberRoute>
            <BarberSchedule />
          </BarberRoute>
        }
      />

      {/* ADMIN ROUTES */}

      <Route
        path="/admin-dashboard"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

<Route
  path="/admin-operations"
  element={
    <AdminRoute>

      <AdminOperations />

    </AdminRoute>
  }
/>

      <Route
        path="/manage-users"
        element={
          <AdminRoute>
            <ManageUsers />
          </AdminRoute>
        }
      />

      <Route
        path="/manage-bookings"
        element={
          <AdminRoute>
            <ManageBookings />
          </AdminRoute>
        }
      />

      <Route
        path="/manage-barbers"
        element={
          <AdminRoute>
            <ManageBarbers />
          </AdminRoute>
        }
      />

      <Route
        path="/manage-services"
        element={
          <AdminRoute>
            <ManageServices />
          </AdminRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <AdminRoute>
            <Analytics />
          </AdminRoute>
        }
      />
    </Routes>
  );
}

export default App;
