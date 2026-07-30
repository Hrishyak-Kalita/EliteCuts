import DashboardLayout from "../../layouts/DashboardLayout";

import { useBarber } from "../../contexts/BarberContext";

const BarberSchedule = () => {

  const {
    assignedBookings,
  } = useBarber();

  const confirmedBookings =
    assignedBookings.filter(
      (booking) =>
        booking.status === "Confirmed",
    );

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-4xl font-bold">

          Schedule

        </h1>

        <p className="text-gray-400 mt-3">

          Manage your upcoming appointments and daily workflow.

        </p>

      </div>

      {confirmedBookings.length === 0 ? (

        <div className="glass rounded-3xl p-10 text-center text-gray-400">

          No scheduled appointments.

        </div>

      ) : (

        <div className="space-y-6">

          {confirmedBookings.map((booking) => (

            <div
              key={booking.id}
              className="glass rounded-3xl p-6"
            >

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                <div>

                  <h2 className="text-2xl font-semibold mb-3">

                    {booking.service}

                  </h2>

                  <div className="space-y-2 text-gray-400">

                    <p>
                      Customer: {booking.userName}
                    </p>

                    <p>
                      Date: {booking.date}
                    </p>

                    <p>
                      Slot: {booking.slot}
                    </p>

                  </div>

                </div>

                <div>

                  <span className="bg-orange-500 px-5 py-3 rounded-full text-sm">

                    Confirmed

                  </span>

                </div>

              </div>

            </div>
          ))}

        </div>

      )}

    </DashboardLayout>
  );
};

export default BarberSchedule;