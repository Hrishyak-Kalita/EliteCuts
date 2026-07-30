import { BOOKING_STATUS } from "../constants/bookingStatus";

/**
 * =====================================================
 * Booking Validator
 * =====================================================
 *
 * Centralized validation for booking data.
 * Business validation only.
 */

const REQUIRED_FIELDS = [
  "userId",
  "barber",
  "date",
  "slot",
];

/**
 * Validate booking payload.
 *
 * @param {Object} booking
 * @throws {Error}
 */
export const validateBooking = (
  booking,
) => {
  if (!booking) {
    throw new Error(
      "Booking data is required.",
    );
  }

  REQUIRED_FIELDS.forEach((field) => {
    if (
      booking[field] === undefined ||
      booking[field] === null ||
      booking[field] === ""
    ) {
      throw new Error(
        `${field} is required.`,
      );
    }
  });

  return true;
};

/**
 * Validate booking status.
 *
 * @param {string} status
 */
export const validateBookingStatus =
  (status) => {
    if (
      !Object.values(
        BOOKING_STATUS,
      ).includes(status)
    ) {
      throw new Error(
        "Invalid booking status.",
      );
    }

    return true;
  };

/**
 * Validate booking identifier.
 *
 * @param {string} bookingId
 */
export const validateBookingId = (
  bookingId,
) => {
  if (
    !bookingId ||
    typeof bookingId !==
      "string"
  ) {
    throw new Error(
      "Invalid booking id.",
    );
  }

  return true;
};