import { useBookings } from "../../contexts/BookingContext";

const BookingTable = () => {
  const { bookings } =
    useBookings();

  return (
    <div className="glass rounded-3xl p-4 md:p-6 overflow-x-auto">

      <h2 className="text-2xl font-bold mb-6">
        Recent Bookings
      </h2>

      {bookings.length === 0 ? (

        <div className="text-center py-10 text-gray-400">

          No bookings available.

        </div>

      ) : (

        <table className="w-full min-w-[700px]">

          <thead>

            <tr className="text-left border-b border-white/10">

              <th className="pb-4">
                Service
              </th>

              <th className="pb-4">
                Barber
              </th>

              <th className="pb-4">
                Date
              </th>

              <th className="pb-4">
                Slot
              </th>

              <th className="pb-4">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {bookings.map((booking) => (

              <tr
                key={booking.id}
                className="border-b border-white/5"
              >

                <td className="py-5">
                  {booking.service}
                </td>

                <td className="py-5">
                  {booking.barber}
                </td>

                <td className="py-5">
                  {booking.date}
                </td>

                <td className="py-5">
                  {booking.slot}
                </td>

                <td className="py-5">

                  <span className="bg-orange-500 px-4 py-2 rounded-full text-sm">

                    {booking.status}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
};

export default BookingTable;