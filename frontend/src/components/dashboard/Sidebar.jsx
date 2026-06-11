import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarCheck,
  User,
  ShieldCheck,
  Scissors,
  LogOut,
  Home,
  Users,
  CheckCircle,
  Briefcase,
  DollarSign,
  Clock3,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import { useProfile } from "../../context/ProfileContext";

import toast from "react-hot-toast";

const Sidebar = () => {
  const navigate = useNavigate();

  const { logout } = useAuth();

  const { profileData } = useProfile();

  // LOGOUT

  const handleLogout = async () => {
    try {
      await logout();

      toast.success("Logged out successfully");

      navigate("/");
    } catch (error) {
      toast.error(error.message);
    }
  };

  // USER LINKS

  const userLinks = [
    {
      name: "Overview",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },

    {
      name: "Upcoming Bookings",
      path: "/upcoming-bookings",
      icon: <CalendarCheck size={20} />,
    },

    {
      name: "Booking History",
      path: "/completed-bookings",
      icon: <CheckCircle size={20} />,
    },

    {
      name: "Profile",
      path: "/profile",
      icon: <User size={20} />,
    },
  ];

  // BARBER LINKS

  const barberLinks = [
    {
      name: "Overview",
      path: "/barber-dashboard",
      icon: <Scissors size={20} />,
    },

    {
      name: "Today's Appointments",
      path: "/assigned-tasks",
      icon: <CalendarCheck size={20} />,
    },

    {
      name: "Completed Services",
      path: "/completed-tasks",
      icon: <CheckCircle size={20} />,
    },

    {
      name: "Earnings",
      path: "/barber-earnings",
      icon: <DollarSign size={20} />,
    },

    {
      name: "Skills & Profile",
      path: "/barber-profile",
      icon: <User size={20} />,
    },

    {
      name: "Availability & Schedule",
      path: "/barber-schedule",
      icon: <Clock3 size={20} />,
    },
  ];

  // ADMIN LINKS

  const adminLinks = [
    {
      name: "Overview",
      path: "/admin-dashboard",
      icon: <ShieldCheck size={20} />,
    },

    {
      name: "Operations",
      path: "/admin-operations",
      icon: <ShieldCheck size={20} />,
    },
    
    {
      name: "Users",
      path: "/manage-users",
      icon: <Users size={20} />,
    },

    {
      name: "Bookings",
      path: "/manage-bookings",
      icon: <CalendarCheck size={20} />,
    },

    {
      name: "Barbers",
      path: "/manage-barbers",
      icon: <Scissors size={20} />,
    },

    {
      name: "Services",
      path: "/manage-services",
      icon: <Briefcase size={20} />,
    },

    {
      name: "Analytics",
      path: "/analytics",
      icon: <LayoutDashboard size={20} />,
    },

    
  ];

  // ROLE LINKS

  const links =
    profileData?.role === "admin"
      ? adminLinks
      : profileData?.role === "barber"
        ? barberLinks
        : userLinks;

  return (
    <aside
      className="
        w-[280px]
        h-screen
        glass
        border-r
        border-white/10
        p-6
        flex
        flex-col
        justify-between
        overflow-y-auto
      "
    >
      {/* TOP */}

      <div>
        {/* LOGO */}

        <div className="mb-10">
          <button
            onClick={() => navigate("/")}
            className="text-3xl font-bold gradient-text"
          >
            EliteCuts
          </button>
        </div>

        {/* NAVIGATION */}

        <div className="flex flex-col gap-3">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-4 rounded-2xl transition font-medium ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "hover:bg-white/5 text-gray-300"
                }`
              }
            >
              {link.icon}

              {link.name}
            </NavLink>
          ))}
        </div>
      </div>

      {/* BOTTOM */}

      <div className="mt-10 flex flex-col gap-3">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-white/5 transition text-gray-300 font-medium"
        >
          <Home size={20} />
          Home
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-red-500 hover:bg-red-600 transition font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
