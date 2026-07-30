
import DashboardLayout from "../../layouts/DashboardLayout";

import { useBarber } from "../../contexts/BarberContext";

import { formatCurrency } from "../../utils/formatCurrency";

import getBookingStatus from "../../utils/getBookingStatus";

const CompletedTasks = () => {

  const {
    assignedBookings,
  } = useBarber();

  const completedTasks =
    assignedBookings.filter(
      (booking) =>
        getBookingStatus(booking) === "completed"
    );

  const totalEarnings =
    completedTasks.reduce(
      (total, booking) =>
        total +
        (booking.barberEarning || 0),
      0
    );

  return (
    <DashboardLayout>

      <div className="mb-10">

        <h1 className="text-3xl md:text-5xl font-bold">
          Completed Tasks
        </h1>

        <p className="text-gray-400 mt-3">
          Review completed grooming sessions and earnings.
        </p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        <div className="glass rounded-3xl p-6">

          <p className="text-gray-400 mb-2">
            Completed Sessions
          </p>

          <h2 className="text-4xl font-bold">
            {completedTasks.length}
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

    </DashboardLayout>
  );
};

export default CompletedTasks;

