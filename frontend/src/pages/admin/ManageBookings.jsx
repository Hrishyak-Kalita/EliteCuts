import { useMemo, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import { useBookings } from "../../contexts/BookingContext";

const ManageBookings = () => {
  const { bookings } =
    useBookings();

  const [statusFilter,
    setStatusFilter] =
    useState("All");

  const [barberFilter,
    setBarberFilter] =
    useState("All");

  // UNIQUE BARBERS

  const barberOptions =
    useMemo(() => {
      const names =
        bookings.map(
          (booking) =>
            booking.barber
        );

      return [
        "All",

        ...new Set(names),
      ];
    }, [bookings]);

  // FILTER BOOKINGS

  const filteredBookings =
    bookings.filter((booking) => {
      const statusMatch =
        statusFilter === "All"
          ? true
          : booking.status ===
            statusFilter;

      const barberMatch =
        barberFilter === "All"
          ? true
          : booking.barber ===
            barberFilter;

      return (
        statusMatch &&
        barberMatch
      );
    });

  // STATUS STYLE

  const getStatusClass =
    (status) => {
      switch (status) {
        case "Completed":
          return "bg-green-500";

        case "Cancelled":
          return "bg-red-500";

        default:
          return "bg-orange-500";
      }
    };

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">

          Booking Management

        </h1>

        <p className="text-gray-400 mt-3">

          Monitor appointments, booking activity, and operational workflows.

        </p>

      </div>

      {/* FILTERS */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        {/* STATUS */}

        <div className="glass rounded-3xl p-5">

          <label className="block mb-3 text-gray-400">

            Filter by Status

          </label>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(
                e.target.value
              )
            }
            className="w-full bg-transparent border border-white/10 rounded-2xl px-4 py-4 outline-none"
          >

            <option
              value="All"
              className="bg-black"
            >
              All
            </option>

            <option
              value="Confirmed"
              className="bg-black"
            >
              Confirmed
            </option>

            <option
              value="Completed"
              className="bg-black"
            >
              Completed
            </option>

            <option
              value="Cancelled"
              className="bg-black"
            >
              Cancelled
            </option>

          </select>

        </div>

        {/* BARBER */}

        <div className="glass rounded-3xl p-5">

          <label className="block mb-3 text-gray-400">

            Filter by Barber

          </label>

          <select
            value={barberFilter}
            onChange={(e) =>
              setBarberFilter(
                e.target.value
              )
            }
            className="w-full bg-transparent border border-white/10 rounded-2xl px-4 py-4 outline-none"
          >

            {barberOptions.map(
              (barber) => (

                <option
                  key={barber}
                  value={barber}
                  className="bg-black"
                >

                  {barber}

                </option>

              )
            )}

          </select>

        </div>

      </div>

      {/* BOOKINGS */}

      {filteredBookings.length ===
      0 ? (

        <div className="glass rounded-3xl p-10 text-center text-gray-400">

          No bookings found.

        </div>

      ) : (

        <div className="grid gap-6">

          {filteredBookings.map(
            (booking) => (

              <div
                key={booking.id}
                className="glass rounded-3xl p-6"
              >

                <div className="flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-8">

                  {/* LEFT */}

                  <div>

                    <h2 className="text-2xl font-semibold mb-4">

                      {
                        booking.service
                      }

                    </h2>

                    <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3 text-gray-400 text-sm md:text-base">

                      <p>
                        Customer:{" "}
                        {
                          booking.userName
                        }
                      </p>

                      <p>
                        Phone:{" "}
                        {
                          booking.customerPhone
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

                      <p>
                        Slot:{" "}
                        {
                          booking.slot
                        }
                      </p>

                      <p>
                        Price: $
                        {
                          booking.servicePrice
                        }
                      </p>

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="flex flex-col items-start 2xl:items-end gap-4">

                    <span
                      className={`${getStatusClass(
                        booking.status
                      )} px-5 py-3 rounded-full text-sm`}
                    >

                      {
                        booking.status
                      }

                    </span>

                    <div className="text-sm text-gray-400 space-y-2">

                      <p>
                        Barber Earned: $
                        {
                          booking.barberEarning
                        }
                      </p>

                      <p>
                        Platform Revenue: $
                        {
                          booking.adminRevenue
                        }
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      )}

    </DashboardLayout>
  );
};

export default ManageBookings;