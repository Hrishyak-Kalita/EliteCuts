import { useMemo } from "react";

import { BOOKING_SLOTS } from "../../constants/bookingSlots";
import { isPastTimeSlot } from "../../utils/time";

const TimeSlots = ({
  selectedSlot,
  setSelectedSlot,
  bookedSlots = [],
  selectedDate,
  selectedBarber,
  disabled = false,
}) => {
  if (!selectedBarber) {
    return (
      <p className="text-gray-400">
        Please select a barber.
      </p>
    );
  }

  const processedSlots = useMemo(() => {
    return BOOKING_SLOTS.map((slot) => {
      const isBooked = bookedSlots.includes(slot);

      const isPast = isPastTimeSlot(
        slot,
        selectedDate,
      );

      const isUnavailable =
        selectedBarber.availability === false;

      const isDisabled =
        disabled ||
        isBooked ||
        isPast ||
        isUnavailable;

      let status = null;

      if (isBooked) {
        status = {
          text: "Booked",
          color: "text-red-400",
        };
      } else if (isPast) {
        status = {
          text: "Expired",
          color: "text-yellow-400",
        };
      } else if (isUnavailable) {
        status = {
          text: "Unavailable",
          color: "text-red-400",
        };
      }

      return {
        slot,
        isDisabled,
        status,
      };
    });
  }, [
    bookedSlots,
    selectedDate,
    selectedBarber,
    disabled,
  ]);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {processedSlots.map(
        ({
          slot,
          isDisabled,
          status,
        }) => (
          <button
            key={slot}
            type="button"
            disabled={isDisabled}
            aria-label={`Select ${slot}`}
            aria-pressed={selectedSlot === slot}
            onClick={() => {
              if (!isDisabled) {
                setSelectedSlot(slot);
              }
            }}
            className={`
              py-3
              rounded-xl
              font-medium
              text-sm
              md:text-base
              transition-all
              duration-200
              active:scale-[0.98]

              ${
                isDisabled
                  ? "bg-gray-700 text-gray-400 cursor-not-allowed opacity-60"
                  : selectedSlot === slot
                    ? "bg-orange-500 text-white"
                    : "glass hover:bg-white/5"
              }
            `}
          >
            {slot}

            {status && (
              <span
                className={`block text-xs mt-1 ${status.color}`}
              >
                {status.text}
              </span>
            )}
          </button>
        ),
      )}
    </div>
  );
};

export default TimeSlots;