const RecentActivity = ({
  bookings,
}) => {
  return (
    <div className="glass rounded-3xl p-6">

      <h2 className="text-2xl font-bold mb-6">

        Recent Activity

      </h2>

      {bookings.length === 0 ? (

        <div className="text-gray-400 text-center py-8">

          No recent activity.

        </div>

      ) : (

        <div className="space-y-5">

          {bookings
            .slice(0, 5)
            .map((booking) => (

              <div
                key={booking.id}
                className="border-b border-white/10 pb-4"
              >

                <p className="font-semibold">

                  {booking.service}

                </p>

                <p className="text-sm text-gray-400 mt-1">

                  {booking.date} •{" "}
                  {booking.slot}

                </p>

              </div>

            ))}

        </div>

      )}

    </div>
  );
};

export default RecentActivity;