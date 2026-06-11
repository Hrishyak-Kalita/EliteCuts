
import DashboardLayout from "../../layouts/DashboardLayout";

import { useBookings } from "../../context/BookingContext";

import UpcomingBookingCard from "../../components/dashboard/UpcomingBookingCard";

import getBookingStatus from "../../utils/getBookingStatus";

const UpcomingBookings = () => {

  const { bookings } =
    useBookings();

  const upcomingBookings =
    bookings.filter(
      (booking) =>
        getBookingStatus(booking) !== "completed"
    );

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">
          Upcoming Bookings
        </h1>

        <p className="text-gray-400 mt-3">
          Manage your upcoming grooming appointments.
        </p>

      </div>

      {upcomingBookings.length === 0 ? (

        <UpcomingBookingCard />

      ) : (

        <div className="grid gap-6">

          {upcomingBookings.map(
            (booking) => (

              <UpcomingBookingCard
                key={booking.id}
                booking={booking}
              />

            )
          )}

        </div>

      )}

    </DashboardLayout>
  );
};

export default UpcomingBookings;
