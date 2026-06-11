
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import {
  Menu,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import { useProfile } from "../../context/ProfileContext";

const Navbar = ({
  toggleSidebar,
}) => {

  const {
    user,
    logout,
    loading,
  } = useAuth();

  const {
    profileData,
  } = useProfile();

  const navigate =
    useNavigate();

  const location =
    useLocation();

  // DASHBOARD ROUTES

  const dashboardRoutes = [
    "/dashboard",
    "/upcoming-bookings",
    "/completed-bookings",
    "/profile",

    "/admin-dashboard",
    "/admin-operations",
    "/manage-users",
    "/manage-bookings",
    "/manage-barbers",
    "/manage-services",
    "/analytics",

    "/barber-dashboard",
    "/assigned-tasks",
    "/completed-tasks",
    "/barber-profile",
    "/barber-earnings",
    "/barber-schedule",
  ];

  const isDashboardRoute =
    dashboardRoutes.some(
      (route) =>
        location.pathname.startsWith(
          route,
        ),
    );

  // LOGOUT

  const handleLogout =
    async () => {

      try {

        await logout();

        toast.success(
          "Logged out successfully",
        );

        navigate("/");

      } catch (error) {

        toast.error(
          error.message,
        );
      }
    };

  // DASHBOARD NAVIGATION

  const handleDashboardNavigation =
    () => {

      if (
        profileData?.role ===
        "admin"
      ) {

        navigate(
          "/admin-dashboard",
        );

      } else if (
        profileData?.role ===
        "barber"
      ) {

        navigate(
          "/barber-dashboard",
        );

      } else {

        navigate(
          "/dashboard",
        );
      }
    };

  // LANDING PAGE NAV ITEMS

  const navItems = [
    {
      label: "Services",
      target: "services",
    },

    {
      label: "Barbers",
      target: "barbers",
    },

    {
      label: "Gallery",
      target: "gallery",
    },

    {
      label: "Reviews",
      target:
        "testimonials",
    },

    {
      label: "Contact",
      target: "contact",
    },
  ];

  // SCROLL

  const handleScroll =
    (sectionId) => {

      if (
        location.pathname !== "/"
      ) {

        navigate("/");

        setTimeout(() => {

          const section =
            document.getElementById(
              sectionId,
            );

          if (section) {

            section.scrollIntoView({
              behavior:
                "smooth",
            });
          }

        }, 300);

        return;
      }

      const section =
        document.getElementById(
          sectionId,
        );

      if (section) {

        section.scrollIntoView({
          behavior:
            "smooth",
        });
      }
    };

  return (
    <motion.nav
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      className="
        fixed
        top-0
        left-0
        w-full
        z-[9999]
        bg-[#0b0b0b]/90
        backdrop-blur-xl
        border-b
        border-white/10
      "
    >

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">

        {/* LEFT */}

        <div className="flex items-center gap-4">

          {/* SIDEBAR MENU */}

          {isDashboardRoute && (

            <button
              onClick={
                toggleSidebar
              }
              className="lg:hidden p-2 rounded-xl hover:bg-white/5 transition"
            >

              <Menu size={24} />

            </button>
          )}

          {/* LOGO */}

          <Link
            to="/"
            className="text-2xl md:text-3xl font-bold gradient-text"
          >

            EliteCuts

          </Link>

        </div>

        {/* CENTER NAV */}

        {!isDashboardRoute && (

          <div className="hidden lg:flex items-center gap-8 font-medium">

            {navItems.map(
              (item) => (

                <button
                  key={item.target}
                  onClick={() =>
                    handleScroll(
                      item.target,
                    )
                  }
                  className="hover:text-orange-400 transition"
                >

                  {item.label}

                </button>
              ),
            )}

          </div>
        )}

        {/* RIGHT */}

        <div className="flex items-center gap-3">

          {loading ? (

            <div className="text-sm text-gray-400">

              Loading...

            </div>

          ) : !user ? (

            <div className="flex items-center gap-3">

              <Link
                to="/login"
                className="border border-orange-500 px-4 py-2 rounded-full hover:bg-orange-500 transition"
              >

                Login

              </Link>

              <Link
                to="/signup"
                className="bg-orange-500 px-4 py-2 rounded-full hover:bg-orange-600 transition"
              >

                Signup

              </Link>

            </div>

          ) : (

            <div className="flex items-center gap-4">

              <button
                onClick={
                  handleDashboardNavigation
                }
                className="flex items-center gap-3 hover:bg-white/5 px-3 py-2 rounded-2xl transition"
              >

                <img
                  src={
                    user?.photoURL ||
                    `https://ui-avatars.com/api/?name=${
                      user?.displayName ||
                      "User"
                    }&background=f97316&color=fff`
                  }
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-orange-500 object-cover"
                />

                <div className="hidden md:block text-left">

                  <p className="font-semibold">

                    {
                      user?.displayName ||
                      "User"
                    }

                  </p>

                  <p className="text-sm text-gray-400 capitalize">

                    {
                      profileData?.role ||
                      "user"
                    }

                  </p>

                </div>

              </button>

              <button
                onClick={
                  handleLogout
                }
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-full transition"
              >

                Logout

              </button>

            </div>

          )}

        </div>

      </div>

    </motion.nav>
  );
};

export default Navbar;

