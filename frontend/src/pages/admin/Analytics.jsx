
import DashboardLayout from "../../layouts/DashboardLayout";

import {
  DollarSign,
  CalendarCheck,
  Users,
  Scissors,
} from "lucide-react";

import { useBookings } from "../../contexts/BookingContext";

import { useBarber } from "../../contexts/BarberContext";

import { useProfile } from "../../contexts/ProfileContext";

import { formatCurrency } from "../../utils/formatCurrency";

const Analytics = () => {

  const { bookings } =
    useBookings();

  const {
    availableBarbers,
  } = useBarber();

  const {
    profileData,
  } = useProfile();

  // TOTAL USERS

  const totalUsers =
    bookings.length;

  // TOTAL REVENUE

  const totalRevenue =
    bookings
      .filter(
        (booking) =>
          booking.status ===
          "Completed",
      )
      .reduce(
        (total, booking) =>
          total +
          (booking.servicePrice || 0),
        0,
      );

  // COMPLETED BOOKINGS

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Completed",
    ).length;

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-4xl md:text-5xl font-bold">

          Revenue Analytics

        </h1>

        <p className="text-gray-400 mt-3">

          Business insights and performance overview.

        </p>

      </div>

      {/* STATS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {/* REVENUE */}

        <div className="glass rounded-3xl p-6">

          <DollarSign
            size={32}
            className="text-green-400 mb-4"
          />

          <p className="text-gray-400 mb-2">

            Total Revenue

          </p>

          <h2 className="text-3xl font-bold text-green-400">

            {
              formatCurrency(
                totalRevenue,
              )
            }

          </h2>

        </div>

        {/* BOOKINGS */}

        <div className="glass rounded-3xl p-6">

          <CalendarCheck
            size={32}
            className="text-orange-400 mb-4"
          />

          <p className="text-gray-400 mb-2">

            Completed Bookings

          </p>

          <h2 className="text-3xl font-bold">

            {
              completedBookings
            }

          </h2>

        </div>

        {/* BARBERS */}

        <div className="glass rounded-3xl p-6">

          <Scissors
            size={32}
            className="text-blue-400 mb-4"
          />

          <p className="text-gray-400 mb-2">

            Active Barbers

          </p>

          <h2 className="text-3xl font-bold">

            {
              availableBarbers.length
            }

          </h2>

        </div>

        {/* USERS */}

        <div className="glass rounded-3xl p-6">

          <Users
            size={32}
            className="text-purple-400 mb-4"
          />

          <p className="text-gray-400 mb-2">

            Total Customers

          </p>

          <h2 className="text-3xl font-bold">

            {
              totalUsers
            }

          </h2>

        </div>

      </div>

      {/* RECENT BOOKINGS */}

      <div className="glass rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-6">

          Recent Completed Bookings

        </h2>

        {bookings.length === 0 ? (

          <div className="text-gray-400">

            No booking data available.

          </div>

        ) : (

          <div className="space-y-5">

            {bookings
              .filter(
                (booking) =>
                  booking.status ===
                  "Completed",
              )
              .slice(0, 5)
              .map((booking) => (

                <div
                  key={booking.id}
                  className="border border-white/10 rounded-2xl p-5"
                >

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>

                      <h3 className="text-xl font-semibold">

                        {
                          booking.service
                        }

                      </h3>

                      <p className="text-gray-400 mt-2">

                        {
                          booking.userName
                        }

                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-green-400 font-bold">

                        {
                          formatCurrency(
                            booking.servicePrice,
                          )
                        }

                      </p>

                      <p className="text-gray-400 text-sm mt-1">

                        {
                          booking.date
                        }

                      </p>

                    </div>

                  </div>

                </div>
              ))}

          </div>
        )}

      </div>

    </DashboardLayout>
  );
};

export default Analytics;

