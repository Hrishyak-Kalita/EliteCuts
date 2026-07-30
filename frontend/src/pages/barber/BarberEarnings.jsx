import DashboardLayout from "../../layouts/DashboardLayout";

import { useBarber } from "../../contexts/BarberContext";

import { formatCurrency } from "../../utils/formatCurrency";

const BarberEarnings = () => {

  const {
    assignedBookings,
  } = useBarber();

  const completedBookings =
    assignedBookings.filter(
      (booking) =>
        booking.status === "Completed",
    );

  // INDIA DATE

  const indianToday =
    new Intl.DateTimeFormat(
      "en-CA",
      {
        timeZone: "Asia/Kolkata",
      },
    ).format(new Date());

  // TODAY

  const todayEarnings =
    completedBookings
      .filter(
        (booking) =>
          booking.date === indianToday,
      )
      .reduce(
        (total, booking) =>
          total +
          (booking.barberEarning || 0),
        0,
      );

  // MONTH

  const currentMonth =
    new Date().getMonth();

  const monthlyEarnings =
    completedBookings
      .filter((booking) => {

        const bookingMonth =
          new Date(
            booking.date,
          ).getMonth();

        return (
          bookingMonth ===
          currentMonth
        );
      })
      .reduce(
        (total, booking) =>
          total +
          (booking.barberEarning || 0),
        0,
      );

  // TOTAL

  const totalEarnings =
    completedBookings.reduce(
      (total, booking) =>
        total +
        (booking.barberEarning || 0),
      0,
    );

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-4xl font-bold">

          Earnings

        </h1>

        <p className="text-gray-400 mt-3">

          Track your income and completed services.

        </p>

      </div>

      {/* STATS */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">

            Today's Earnings

          </p>

          <h2 className="text-4xl font-bold text-yellow-400">

            {formatCurrency(todayEarnings)}

          </h2>

        </div>

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">

            Monthly Earnings

          </p>

          <h2 className="text-4xl font-bold text-orange-400">

            {formatCurrency(monthlyEarnings)}

          </h2>

        </div>

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">

            Total Earnings

          </p>

          <h2 className="text-4xl font-bold text-green-400">

            {formatCurrency(totalEarnings)}

          </h2>

        </div>

      </div>

      {/* HISTORY */}

      <div className="glass rounded-3xl p-8">

        <h2 className="text-2xl font-bold mb-8">

          Earnings History

        </h2>

        {completedBookings.length === 0 ? (

          <div className="text-gray-400">

            No earnings available yet.

          </div>

        ) : (

          <div className="space-y-5">

            {completedBookings.map((booking) => (

              <div
                key={booking.id}
                className="bg-black/20 border border-white/10 rounded-2xl p-5 flex items-center justify-between"
              >

                <div>

                  <h3 className="font-semibold text-lg">

                    {booking.service}

                  </h3>

                  <p className="text-gray-400 text-sm mt-1">

                    {booking.date} • {booking.slot}

                  </p>

                </div>

                <div className="text-green-400 font-semibold text-lg">

                  {formatCurrency(
                    booking.barberEarning,
                  )}

                </div>

              </div>
            ))}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default BarberEarnings;