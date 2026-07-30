import { useNavigate } from "react-router-dom";

import DashboardLayout from "../../layouts/DashboardLayout";

import {
  Users,
  Scissors,
  CalendarCheck,
  DollarSign,
  ArrowRight,
} from "lucide-react";

import { useAdmin } from "../../contexts/AdminContext";

import { useBookings } from "../../contexts/BookingContext";

const AdminDashboard = () => {
  const navigate =
    useNavigate();

  const {
    analytics,

    users,
  } = useAdmin();

  const { bookings } =
    useBookings();

  // RECENT BOOKINGS

  const recentBookings =
    [...bookings]
      .reverse()
      .slice(0, 5);

  // BARBERS

  const barbers =
    users.filter(
      (user) =>
        user.role === "barber"
    );

  // TOP BARBER

  const topBarber =
    barbers[0];

  // ACTIVE BOOKINGS

  const activeBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Confirmed"
    );

  // COMPLETED BOOKINGS

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Completed"
    );

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">

          Admin Control Center

        </h1>

        <p className="text-gray-400 mt-3 max-w-3xl">

          Monitor platform operations, workforce performance, bookings, and business growth from a centralized management system.

        </p>

      </div>

      {/* OVERVIEW */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {/* USERS */}

        <div className="glass rounded-3xl p-6">

          <div className="flex items-center justify-between mb-4">

            <p className="text-gray-400">

              Users

            </p>

            <Users size={24} />

          </div>

          <h2 className="text-4xl font-bold">

            {
              analytics.totalUsers
            }

          </h2>

        </div>

        {/* BOOKINGS */}

        <div className="glass rounded-3xl p-6">

          <div className="flex items-center justify-between mb-4">

            <p className="text-gray-400">

              Bookings

            </p>

            <CalendarCheck
              size={24}
            />

          </div>

          <h2 className="text-4xl font-bold">

            {
              analytics.totalBookings
            }

          </h2>

        </div>

        {/* BARBERS */}

        <div className="glass rounded-3xl p-6">

          <div className="flex items-center justify-between mb-4">

            <p className="text-gray-400">

              Barbers

            </p>

            <Scissors size={24} />

          </div>

          <h2 className="text-4xl font-bold">

            {
              analytics.totalBarbers
            }

          </h2>

        </div>

        {/* REVENUE */}

        <div className="glass rounded-3xl p-6">

          <div className="flex items-center justify-between mb-4">

            <p className="text-gray-400">

              Revenue

            </p>

            <DollarSign
              size={24}
            />

          </div>

          <h2 className="text-4xl font-bold text-green-400">

            $
            {
              analytics.totalRevenue
            }

          </h2>

        </div>

      </div>

      {/* QUICK OPERATIONS */}

      <div className="mb-10">

        <div className="flex items-center justify-between mb-6">

          <div>

            <h2 className="text-2xl font-bold">

              Quick Operations

            </h2>

            <p className="text-gray-400 mt-2">

              Quickly access operational management systems.

            </p>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          {/* USERS */}

          <button
            onClick={() =>
              navigate(
                "/manage-users"
              )
            }
            className="glass rounded-3xl p-6 text-left hover:border-orange-500 border border-transparent transition"
          >

            <div className="flex items-center justify-between mb-6">

              <Users size={30} />

              <ArrowRight
                size={20}
              />

            </div>

            <h3 className="text-xl font-semibold mb-2">

              Manage Users

            </h3>

            <p className="text-gray-400 text-sm">

              Customer and staff management.

            </p>

          </button>

          {/* BOOKINGS */}

          <button
            onClick={() =>
              navigate(
                "/manage-bookings"
              )
            }
            className="glass rounded-3xl p-6 text-left hover:border-orange-500 border border-transparent transition"
          >

            <div className="flex items-center justify-between mb-6">

              <CalendarCheck
                size={30}
              />

              <ArrowRight
                size={20}
              />

            </div>

            <h3 className="text-xl font-semibold mb-2">

              Manage Bookings

            </h3>

            <p className="text-gray-400 text-sm">

              Appointment operations and tracking.

            </p>

          </button>

          {/* BARBERS */}

          <button
            onClick={() =>
              navigate(
                "/manage-barbers"
              )
            }
            className="glass rounded-3xl p-6 text-left hover:border-orange-500 border border-transparent transition"
          >

            <div className="flex items-center justify-between mb-6">

              <Scissors
                size={30}
              />

              <ArrowRight
                size={20}
              />

            </div>

            <h3 className="text-xl font-semibold mb-2">

              Manage Barbers

            </h3>

            <p className="text-gray-400 text-sm">

              Workforce operations and performance.

            </p>

          </button>

          {/* ANALYTICS */}

          <button
            onClick={() =>
              navigate(
                "/analytics"
              )
            }
            className="glass rounded-3xl p-6 text-left hover:border-orange-500 border border-transparent transition"
          >

            <div className="flex items-center justify-between mb-6">

              <DollarSign
                size={30}
              />

              <ArrowRight
                size={20}
              />

            </div>

            <h3 className="text-xl font-semibold mb-2">

              Analytics

            </h3>

            <p className="text-gray-400 text-sm">

              Revenue and operational insights.

            </p>

          </button>

        </div>

      </div>

      {/* OPERATIONS OVERVIEW */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-10">

        {/* ACTIVE BOOKINGS */}

        <div className="glass rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-6">

            Operational Summary

          </h2>

          <div className="space-y-5">

            <div className="flex items-center justify-between">

              <p className="text-gray-400">

                Active Sessions

              </p>

              <span className="bg-orange-500 px-4 py-2 rounded-full text-sm">

                {
                  activeBookings.length
                }

              </span>

            </div>

            <div className="flex items-center justify-between">

              <p className="text-gray-400">

                Completed Sessions

              </p>

              <span className="bg-green-500 px-4 py-2 rounded-full text-sm">

                {
                  completedBookings.length
                }

              </span>

            </div>

            <div className="flex items-center justify-between">

              <p className="text-gray-400">

                Active Barbers

              </p>

              <span className="bg-blue-500 px-4 py-2 rounded-full text-sm">

                {barbers.length}

              </span>

            </div>

          </div>

        </div>

        {/* TOP BARBER */}

        <div className="glass rounded-3xl p-6">

          <h2 className="text-2xl font-bold mb-6">

            Workforce Highlight

          </h2>

          {topBarber ? (

            <div className="flex items-center gap-5">

              <img
                src={
                  topBarber.photoURL ||
                  `https://ui-avatars.com/api/?name=${
                    topBarber.name ||
                    "Barber"
                  }&background=f97316&color=fff`
                }
                alt={
                  topBarber.name
                }
                className="w-20 h-20 rounded-2xl object-cover border border-orange-500"
              />

              <div>

                <h3 className="text-2xl font-semibold mb-2">

                  {
                    topBarber.name ||
                    "Barber"
                  }

                </h3>

                <p className="text-gray-400 mb-1">

                  {
                    topBarber.specialization ||
                    "Professional Barber"
                  }

                </p>

                <p className="text-gray-500 text-sm">

                  EliteCuts Workforce

                </p>

              </div>

            </div>

          ) : (

            <div className="text-gray-400">

              No barber data available.

            </div>

          )}

        </div>

      </div>

      {/* RECENT BOOKINGS */}

      <div className="glass rounded-3xl p-6">

        <div className="flex items-center justify-between mb-8">

          <div>

            <h2 className="text-2xl font-bold">

              Recent Bookings

            </h2>

            <p className="text-gray-400 mt-2">

              Latest appointment activity across the platform.

            </p>

          </div>

        </div>

        {recentBookings.length ===
        0 ? (

          <div className="text-center text-gray-400 py-10">

            No booking activity available.

          </div>

        ) : (

          <div className="grid gap-5">

            {recentBookings.map(
              (booking) => (

                <div
                  key={booking.id}
                  className="border border-white/10 rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5"
                >

                  {/* LEFT */}

                  <div>

                    <h3 className="text-xl font-semibold mb-2">

                      {
                        booking.service
                      }

                    </h3>

                    <div className="space-y-1 text-gray-400 text-sm">

                      <p>
                        Customer:{" "}
                        {
                          booking.userName
                        }
                      </p>

                      <p>
                        Barber:{" "}
                        {
                          booking.barber
                        }
                      </p>

                      <p>
                        Date:{" "}
                        {
                          booking.date
                        }
                      </p>

                    </div>

                  </div>

                  {/* STATUS */}

                  <span
                    className={`px-5 py-3 rounded-full text-sm w-fit ${
                      booking.status ===
                      "Completed"
                        ? "bg-green-500"
                        : booking.status ===
                          "Cancelled"
                        ? "bg-red-500"
                        : "bg-orange-500"
                    }`}
                  >

                    {
                      booking.status
                    }

                  </span>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default AdminDashboard;