import DashboardLayout from "../../layouts/DashboardLayout";

import { useBarber } from "../../contexts/BarberContext";

import { useBookings } from "../../contexts/BookingContext";

import toast from "react-hot-toast";

import { formatCurrency } from "../../utils/formatCurrency";

import getBookingStatus from "../../utils/getBookingStatus";



const AssignedTasks = () => {
  const { assignedBookings } = useBarber();

  const { changeBookingStatus } = useBookings();

  // CONFIRMED BOOKINGS

  const tasks = assignedBookings.filter(
    (booking) => getBookingStatus(booking) === "confirmed"
  );

  // VALIDATE SLOT TIME

  const canCompleteBooking = (bookingDate, slot) => {
    const [time, modifier] = slot.split(" ");

    let [hours, minutes] = time.split(":").map(Number);

    if (modifier === "PM" && hours !== 12) {
      hours += 12;
    }

    if (modifier === "AM" && hours === 12) {
      hours = 0;
    }

    const bookingDateTime = new Date(bookingDate);

    bookingDateTime.setHours(hours, minutes, 0, 0);

    return new Date() >= bookingDateTime;
  };

  // HANDLE STATUS

  const handleStatusChange = async (booking, status) => {
    // COMPLETE VALIDATION

    if (status === "Completed") {
      const allowed = canCompleteBooking(booking.date, booking.slot);

      if (!allowed) {
        toast.error("Cannot complete booking before scheduled time");

        return;
      }
    }

    try {
      await changeBookingStatus(booking.id, status);

      toast.success(`Booking ${status.toLowerCase()} successfully`);
    } catch (error) {
      console.log(error);

      toast.error("Failed to update booking");
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-10">
        <h1 className="text-3xl md:text-5xl font-bold">Assigned Tasks</h1>

        <p className="text-gray-400 mt-3">
          Manage upcoming customer appointments and grooming sessions.
        </p>
      </div>

      {tasks.length === 0 ? (
        <div className="glass rounded-3xl p-10 text-center text-gray-400">
          No assigned tasks available.
        </div>
      ) : (
        <div className="grid gap-6">
          {tasks.map((booking) => (
            <div key={booking.id} className="glass rounded-3xl p-6">
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                {/* LEFT */}

                <div>
                  <h2 className="text-2xl font-semibold mb-3">
                    {booking.service}
                  </h2>

                  <div className="space-y-2 text-gray-400 text-sm md:text-base">
                    <p>Customer: {booking.userName}</p>

                    <p>Phone: {booking.customerPhone}</p>

                    <p>Date: {booking.date}</p>

                    <p>Slot: {booking.slot}</p>

                    <p>
                      Booking Amount: {formatCurrency(booking.servicePrice)}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => handleStatusChange(booking, "Completed")}
                    className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-full transition font-medium"
                  >
                    Complete
                  </button>

                  <button
                    onClick={() => handleStatusChange(booking, "Cancelled")}
                    className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-full transition font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default AssignedTasks;
