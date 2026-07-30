import DashboardLayout from "../../layouts/DashboardLayout";

import { useAdmin } from "../../contexts/AdminContext";

import { useBookings } from "../../contexts/BookingContext";

const ManageBarbers = () => {
  const { users } =
    useAdmin();

  const { bookings } =
    useBookings();

  // BARBERS ONLY

  const barbers =
    users.filter(
      (user) =>
        user.role === "barber"
    );

  // GET BARBER ANALYTICS

  const getBarberStats =
    (barberName) => {
      const barberBookings =
        bookings.filter(
          (booking) =>
            booking.barber ===
            barberName
        );

      const completedTasks =
        barberBookings.filter(
          (booking) =>
            booking.status ===
            "Completed"
        );

      const earnings =
        completedTasks.reduce(
          (total, booking) =>
            total +
            (booking.barberEarning ||
              0),
          0
        );

      return {
        totalBookings:
          barberBookings.length,

        completedTasks:
          completedTasks.length,

        earnings,
      };
    };

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">

          Barber Management

        </h1>

        <p className="text-gray-400 mt-3">

          Manage barber operations, performance, and workforce analytics.

        </p>

      </div>

      {/* BARBERS */}

      {barbers.length === 0 ? (

        <div className="glass rounded-3xl p-10 text-center text-gray-400">

          No barber accounts available.

        </div>

      ) : (

        <div className="grid gap-6">

          {barbers.map((barber) => {
            const stats =
              getBarberStats(
                barber.name
              );

            return (
              <div
                key={barber.id}
                className="glass rounded-3xl p-6"
              >

                <div className="flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-8">

                  {/* LEFT */}

                  <div className="flex items-start gap-5">

                    {/* IMAGE */}

                    <img
                      src={
                        barber.photoURL ||
                        `https://ui-avatars.com/api/?name=${
                          barber.name ||
                          "Barber"
                        }&background=f97316&color=fff`
                      }
                      alt={
                        barber.name
                      }
                      className="w-20 h-20 rounded-2xl object-cover border border-orange-500"
                    />

                    {/* DETAILS */}

                    <div>

                      <h2 className="text-2xl font-semibold mb-3">

                        {
                          barber.name ||
                          "Barber"
                        }

                      </h2>

                      <div className="space-y-2 text-gray-400 text-sm md:text-base">

                        <p>
                          Email:{" "}
                          {
                            barber.email
                          }
                        </p>

                        <p>
                          Specialization:{" "}
                          {
                            barber.specialization ||
                            "N/A"
                          }
                        </p>

                        <p>
                          Experience:{" "}
                          {
                            barber.experience ||
                            "N/A"
                          }{" "}
                          years
                        </p>

                        <p>
                          Phone:{" "}
                          {
                            barber.phone ||
                            "N/A"
                          }
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* RIGHT */}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full 2xl:w-auto">

                    {/* BOOKINGS */}

                    <div className="bg-black/20 rounded-2xl p-5 min-w-[180px]">

                      <p className="text-gray-400 mb-2 text-sm">

                        Total Bookings

                      </p>

                      <h3 className="text-3xl font-bold">

                        {
                          stats.totalBookings
                        }

                      </h3>

                    </div>

                    {/* COMPLETED */}

                    <div className="bg-black/20 rounded-2xl p-5 min-w-[180px]">

                      <p className="text-gray-400 mb-2 text-sm">

                        Completed

                      </p>

                      <h3 className="text-3xl font-bold text-green-400">

                        {
                          stats.completedTasks
                        }

                      </h3>

                    </div>

                    {/* EARNINGS */}

                    <div className="bg-black/20 rounded-2xl p-5 min-w-[180px]">

                      <p className="text-gray-400 mb-2 text-sm">

                        Earnings

                      </p>

                      <h3 className="text-3xl font-bold text-orange-400">

                        $
                        {
                          stats.earnings
                        }

                      </h3>

                    </div>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      )}

    </DashboardLayout>
  );
};

export default ManageBarbers;