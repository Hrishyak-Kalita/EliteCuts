const UpcomingBookingCard = ({
  booking,
}) => {
  if (!booking) {
    return (
      <div className="glass rounded-3xl p-8 text-center text-gray-400">

        No upcoming appointment.

      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 md:p-8">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

        {/* LEFT */}

        <div>

          <p className="text-orange-400 font-semibold mb-3">

            NEXT APPOINTMENT

          </p>

          <h2 className="text-2xl md:text-3xl font-bold mb-4">

            {booking.service}

          </h2>

          <div className="space-y-2 text-gray-400 text-sm md:text-base">

            <p>
              Barber: {booking.barber}
            </p>

            <p>
              Date: {booking.date}
            </p>

            <p>
              Slot: {booking.slot}
            </p>

          </div>

        </div>

        {/* STATUS */}

        <div>

          <span className="bg-orange-500 px-5 py-3 rounded-full text-sm">

            {booking.status}

          </span>

        </div>

      </div>

    </div>
  );
};

export default UpcomingBookingCard;