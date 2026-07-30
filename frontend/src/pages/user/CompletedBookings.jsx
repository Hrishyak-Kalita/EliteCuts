
import {
  useState,
} from "react";

import DashboardLayout from "../../layouts/DashboardLayout";

import { useBookings } from "../../contexts/BookingContext";

import ReviewModal from "../../components/reviews/ReviewModal";

import getBookingStatus from "../../utils/getBookingStatus";

const CompletedBookings = () => {

  const { bookings } =
    useBookings();

  const [
    selectedBooking,
    setSelectedBooking,
  ] = useState(null);

  const completedBookings =
    bookings.filter(
      (booking) =>
        getBookingStatus(booking) === "completed"
    );

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">
          Completed Bookings
        </h1>

        <p className="text-gray-400 mt-3">
          Review your completed grooming experiences.
        </p>

      </div>

      {completedBookings.length === 0 ? (

        <div className="glass rounded-3xl p-10 text-center text-gray-400">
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

                <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">

                  <div>

                    <h2 className="text-2xl font-semibold mb-3">
                      {booking.service}
                    </h2>

                    <div className="space-y-2 text-gray-400 text-sm md:text-base">

                      <p>
                        Barber:
                        {" "}
                        {booking.barber}
                      </p>

                      <p>
                        Date:
                        {" "}
                        {booking.date}
                      </p>

                      <p>
                        Slot:
                        {" "}
                        {booking.slot}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      )}

      {selectedBooking && (

        <ReviewModal
          booking={selectedBooking}
          onClose={() =>
            setSelectedBooking(null)
          }
        />

      )}

    </DashboardLayout>
  );
};

export default CompletedBookings;

