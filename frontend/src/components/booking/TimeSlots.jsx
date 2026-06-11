const slots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

// CONVERT SLOT TO 24H

const convertTo24Hour = (
  time,
) => {

  const [
    hourMinute,
    modifier,
  ] = time.split(" ");

  let [
    hours,
    minutes,
  ] = hourMinute
    .split(":");

  hours =
    parseInt(hours);

  if (
    modifier === "PM" &&
    hours !== 12
  ) {
    hours += 12;
  }

  if (
    modifier === "AM" &&
    hours === 12
  ) {
    hours = 0;
  }

  return {
    hours,

    minutes:
      parseInt(minutes),
  };
};

const TimeSlots = ({
  selectedSlot,

  setSelectedSlot,

  bookedSlots = [],

  selectedDate,

  selectedBarber,
}) => {

  // NO BARBER

  if (!selectedBarber) {

    return (
      <p className="text-gray-400">

        Please select a barber.

      </p>
    );
  }

  // INDIAN CURRENT TIME

  const indianNow =
    new Date(
      new Date().toLocaleString(
        "en-US",
        {
          timeZone:
            "Asia/Kolkata",
        },
      ),
    );

  // TODAY YYYY-MM-DD

  const indianToday =
    `${indianNow.getFullYear()}-${String(
      indianNow.getMonth() +
        1,
    ).padStart(2, "0")}-${String(
      indianNow.getDate(),
    ).padStart(2, "0")}`;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

      {slots.map(
        (slot) => {

          // BOOKED SLOT

          const isBooked =
            bookedSlots.includes(
              slot,
            );

          // PAST SLOT

          let isPastSlot =
            false;

          if (
            selectedDate ===
            indianToday
          ) {

            const {
              hours,
              minutes,
            } =
              convertTo24Hour(
                slot,
              );

            // SLOT TIME

            const slotDate =
              new Date(
                indianNow,
              );

            slotDate.setHours(
              hours,
              minutes,
              0,
              0,
            );

            // STRICT CHECK

            isPastSlot =
              slotDate.getTime() <=
              indianNow.getTime();
          }

          // BARBER UNAVAILABLE

          const isBarberUnavailable =
            selectedBarber
              ?.availability ===
            false;

          // FINAL DISABLED

          const isDisabled =
            isBooked ||
            isPastSlot ||
            isBarberUnavailable;

          return (
            <button
              key={slot}

              type="button"

              disabled={
                isDisabled
              }

              onClick={() => {

                if (
                  isDisabled
                ) {
                  return;
                }

                setSelectedSlot(
                  slot,
                );
              }}

              className={`
                py-3 rounded-xl transition text-sm md:text-base font-medium

                ${
                  isDisabled
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed opacity-60"
                    : selectedSlot ===
                      slot
                    ? "bg-orange-500 text-white"
                    : "glass hover:bg-white/5"
                }
              `}
            >

              {slot}

              {/* BOOKED */}

              {isBooked && (

                <span className="block text-xs mt-1 text-red-400">

                  Booked

                </span>

              )}

              {/* EXPIRED */}

              {!isBooked &&
                isPastSlot && (

                <span className="block text-xs mt-1 text-yellow-400">

                  Expired

                </span>

              )}

              {/* BARBER OFFLINE */}

              {!isBooked &&
                !isPastSlot &&
                isBarberUnavailable && (

                <span className="block text-xs mt-1 text-red-400">

                  Unavailable

                </span>

              )}

            </button>
          );
        },
      )}

    </div>
  );
};

export default TimeSlots;