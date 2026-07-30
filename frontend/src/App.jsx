import {
  Route,
  Routes,
} from "react-router-dom";

/* Public */

import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Team from "./pages/public/Team";
import Gallery from "./pages/public/Gallery";
import Contact from "./pages/public/Contact";
import BookAppointment from "./pages/public/BookAppointment";

/* Auth */

import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

/* User */

import UserDashboard from "./pages/user/UserDashboard";
import UpcomingBookings from "./pages/user/UpcomingBookings";
import CompletedBookings from "./pages/user/CompletedBookings";
import Profile from "./pages/user/Profile";

/* Barber */

import BarberDashboard from "./pages/barber/BarberDashboard";
import AssignedTasks from "./pages/barber/AssignedTasks";
import CompletedTasks from "./pages/barber/CompletedTasks";
import BarberProfile from "./pages/barber/BarberProfile";
import BarberEarnings from "./pages/barber/BarberEarnings";
import BarberSchedule from "./pages/barber/BarberSchedule";

/* Admin */

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOperations from "./pages/admin/AdminOperations";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageBarbers from "./pages/admin/ManageBarbers";
import ManageServices from "./pages/admin/ManageServices";
import Analytics from "./pages/admin/Analytics";

/* Protected Routes */

import ProtectedRoute from "./components/protected/ProtectedRoute";
import AdminRoute from "./components/protected/AdminRoute";
import BarberRoute from "./components/protected/BarberRoute";

function App() {
  return (
    <Routes>
      {/* Public */}

      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path="/team" element={<Team />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />

      {/* Auth */}

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* User */}

      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<UserDashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/upcoming-bookings"
          element={<UpcomingBookings />}
        />

        <Route
          path="/completed-bookings"
          element={<CompletedBookings />}
        />

        <Route
          path="/book-appointment/:serviceId"
          element={<BookAppointment />}
        />
      </Route>

      {/* Barber */}

      <Route element={<BarberRoute />}>
        <Route
          path="/barber-dashboard"
          element={<BarberDashboard />}
        />

        <Route
          path="/assigned-tasks"
          element={<AssignedTasks />}
        />

        <Route
          path="/completed-tasks"
          element={<CompletedTasks />}
        />

        <Route
          path="/barber-profile"
          element={<BarberProfile />}
        />

        <Route
          path="/barber-earnings"
          element={<BarberEarnings />}
        />

        <Route
          path="/barber-schedule"
          element={<BarberSchedule />}
        />
      </Route>

      {/* Admin */}

      <Route element={<AdminRoute />}>
        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin-operations"
          element={<AdminOperations />}
        />

        <Route
          path="/manage-users"
          element={<ManageUsers />}
        />

        <Route
          path="/manage-bookings"
          element={<ManageBookings />}
        />

        <Route
          path="/manage-barbers"
          element={<ManageBarbers />}
        />

        <Route
          path="/manage-services"
          element={<ManageServices />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />
      </Route>
    </Routes>
  );
}

export default App;