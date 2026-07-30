import DashboardLayout from "../../layouts/DashboardLayout";

import { useBookings } from "../../contexts/BookingContext";

const MyBookings = () => {
  const {
    bookings,

    removeBooking,
  } = useBookings();

  // FILTER BOOKINGS

  const upcomingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Confirmed"
    );

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Completed"
    );

  const cancelledBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Cancelled"
    );

  return (
    <DashboardLayout>

      {/* HEADER */}

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">

          My Bookings

        </h1>

        <p className="text-gray-400 mt-3 text-sm md:text-base">

          Manage your appointments and grooming sessions.

        </p>

      </div>

      {/* UPCOMING */}

      <div className="mb-14">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl md:text-3xl font-bold">

            Upcoming Appointments

          </h2>

          <span className="bg-orange-500 px-4 py-2 rounded-full text-sm">

            {upcomingBookings.length}

          </span>

        </div>

        {upcomingBookings.length ===
        0 ? (

          <div className="glass rounded-3xl p-8 text-center text-gray-400">

            No upcoming bookings.

          </div>

        ) : (

          <div className="grid gap-6">

            {upcomingBookings.map(
              (booking) => (

                <div
                  key={booking.id}
                  className="glass rounded-3xl p-6"
                >

                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                    <div>

                      <h3 className="text-2xl font-semibold mb-3">

                        {booking.service}

                      </h3>

                      <div className="space-y-2 text-gray-400 text-sm md:text-base">

                        <p>
                          Barber:{" "}
                          {booking.barber}
                        </p>

                        <p>
                          Date:{" "}
                          {booking.date}
                        </p>

                        <p>
                          Slot:{" "}
                          {booking.slot}
                        </p>

                        <p>
                          Duration:{" "}
                          {
                            booking.duration
                          }
                        </p>

                      </div>

                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">

                      <span className="bg-orange-500 px-5 py-2 rounded-full text-sm">

                        {booking.status}

                      </span>

                      <button
                        onClick={() =>
                          removeBooking(
                            booking.id
                          )
                        }
                        className="border border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition px-5 py-2 rounded-full"
                      >

                        Cancel

                      </button>

                    </div>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

      {/* COMPLETED */}

      <div className="mb-14">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl md:text-3xl font-bold">

            Completed Sessions

          </h2>

          <span className="bg-green-500 px-4 py-2 rounded-full text-sm">

            {completedBookings.length}

          </span>

        </div>

        {completedBookings.length ===
        0 ? (

          <div className="glass rounded-3xl p-8 text-center text-gray-400">

            No completed bookings yet.

          </div>

        ) : (

          <div className="grid gap-6">

            {completedBookings.map(
              (booking) => (

                <div
                  key={booking.id}
                  className="glass rounded-3xl p-6"
                >

                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                    <div>

                      <h3 className="text-2xl font-semibold mb-3">

                        {booking.service}

                      </h3>

                      <div className="space-y-2 text-gray-400 text-sm md:text-base">

                        <p>
                          Barber:{" "}
                          {booking.barber}
                        </p>

                        <p>
                          Date:{" "}
                          {booking.date}
                        </p>

                        <p>
                          Slot:{" "}
                          {booking.slot}
                        </p>

                      </div>

                    </div>

                    <span className="bg-green-500 px-5 py-2 rounded-full text-sm w-fit">

                      Completed

                    </span>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

      {/* CANCELLED */}

      <div>

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl md:text-3xl font-bold">

            Cancelled Sessions

          </h2>

          <span className="bg-red-500 px-4 py-2 rounded-full text-sm">

            {cancelledBookings.length}

          </span>

        </div>

        {cancelledBookings.length ===
        0 ? (

          <div className="glass rounded-3xl p-8 text-center text-gray-400">

            No cancelled bookings.

          </div>

        ) : (

          <div className="grid gap-6">

            {cancelledBookings.map(
              (booking) => (

                <div
                  key={booking.id}
                  className="glass rounded-3xl p-6"
                >

                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                    <div>

                      <h3 className="text-2xl font-semibold mb-3">

                        {booking.service}

                      </h3>

                      <div className="space-y-2 text-gray-400">

                        <p>
                          Barber:{" "}
                          {booking.barber}
                        </p>

                        <p>
                          Date:{" "}
                          {booking.date}
                        </p>

                        <p>
                          Slot:{" "}
                          {booking.slot}
                        </p>

                      </div>

                    </div>

                    <span className="bg-red-500 px-5 py-2 rounded-full text-sm w-fit">

                      Cancelled

                    </span>

                  </div>

                </div>

              )
            )}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default MyBookings;