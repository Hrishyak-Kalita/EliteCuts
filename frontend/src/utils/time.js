/**
 * Converts a 12-hour time string (e.g. "3:00 PM")
 * into 24-hour format.
 */
export const convertTo24Hour = (time) => {
  const [hourMinute, modifier] = time.split(" ");

  let [hours, minutes] = hourMinute.split(":");

  hours = parseInt(hours, 10);

  if (modifier === "PM" && hours !== 12) {
    hours += 12;
  }

  if (modifier === "AM" && hours === 12) {
    hours = 0;
  }

  return {
    hours,
    minutes: parseInt(minutes, 10),
  };
};

/**
 * Returns current date & time in Indian timezone.
 */
export const getIndianCurrentDateTime = () =>
  new Date(
    new Date().toLocaleString("en-US", {
      timeZone: "Asia/Kolkata",
    }),
  );

/**
 * Returns today's date in YYYY-MM-DD format
 * using Indian timezone.
 */
export const getIndianToday = () => {
  const now = getIndianCurrentDateTime();

  return `${now.getFullYear()}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}-${String(
    now.getDate(),
  ).padStart(2, "0")}`;
};

/**
 * Returns true if the slot has already passed.
 */
export const isPastTimeSlot = (
  slot,
  selectedDate,
) => {
  if (selectedDate !== getIndianToday()) {
    return false;
  }

  const now =
    getIndianCurrentDateTime();

  const {
    hours,
    minutes,
  } = convertTo24Hour(slot);

  const slotTime =
    new Date(now);

  slotTime.setHours(
    hours,
    minutes,
    0,
    0,
  );

  return slotTime <= now;
};