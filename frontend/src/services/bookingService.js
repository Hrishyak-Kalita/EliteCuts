import * as bookingRepository from "../repositories/bookingRepository";

import { withAsyncOperation } from "../lib/withAsyncOperation";

import { BOOKING_STATUS } from "../constants/bookingStatus";
import { ROLES } from "../constants/roles";

import {
    validateBooking,
    validateBookingId,
    validateBookingStatus,
} from "../validators/booking.validator";

const SERVICE = "BookingService";

/* -------------------------------------------------------------------------- */
/*                                   CRUD                                     */
/* -------------------------------------------------------------------------- */

export const createBooking = (booking) =>
  withAsyncOperation(
    `${SERVICE}:createBooking`,
    async () => {
      validateBooking(booking);

      const slotBookings =
        await bookingRepository.findBySlot(
          booking.barber,
          booking.date,
          booking.slot,
        );

      const slotTaken = slotBookings.some(
        (item) =>
          item.status !==
          BOOKING_STATUS.CANCELLED,
      );

      if (slotTaken) {
        throw new Error(
          "Selected slot is already booked.",
        );
      }

      const userConflicts =
        await bookingRepository.findUserConflicts(
          booking.userId,
          booking.date,
          booking.slot,
        );

      const hasConflict =
        userConflicts.some(
          (item) =>
            item.status !==
            BOOKING_STATUS.CANCELLED,
        );

      if (hasConflict) {
        throw new Error(
          "You already have a booking for this slot.",
        );
      }

      return bookingRepository.createBooking({
        ...booking,
      });
    },
  );

export const getBookingById = (
  bookingId,
) =>
  withAsyncOperation(
    `${SERVICE}:getBookingById`,
    async () => {
      validateBookingId(bookingId);

      return bookingRepository.getBookingById(
        bookingId,
      );
    },
  );

/**
 * Returns bookings based on the user's role.
 * Used by BookingContext.refreshBookings()
 */
export const getBookings = (
  user,
  profile,
) =>
  withAsyncOperation(
    `${SERVICE}:getBookings`,
    async () => {
      if (!user || !profile) {
        return [];
      }

      if (
        profile.role ===
        ROLES.ADMIN
      ) {
        return bookingRepository.getBookings();
      }

      if (
        profile.role ===
        ROLES.BARBER
      ) {
        return bookingRepository.getBookingsByBarber(
          profile.name,
        );
      }

      return bookingRepository.getBookingsByUser(
        user.uid,
      );
    },
  );

export const getAllBookings = () =>
  withAsyncOperation(
    `${SERVICE}:getAllBookings`,
    () =>
      bookingRepository.getBookings(),
  );

export const getUserBookings = (
  userId,
) =>
  withAsyncOperation(
    `${SERVICE}:getUserBookings`,
    async () => {
      return bookingRepository.getBookingsByUser(
        userId,
      );
    },
  );

export const getBarberBookings = (
  barber,
) =>
  withAsyncOperation(
    `${SERVICE}:getBarberBookings`,
    async () => {
      return bookingRepository.getBookingsByBarber(
        barber,
      );
    },
  );

export const cancelBooking = (
  bookingId,
) =>
  withAsyncOperation(
    `${SERVICE}:cancelBooking`,
    async () => {
      validateBookingId(bookingId);

      return bookingRepository.updateBooking(
        bookingId,
        {
          status:
            BOOKING_STATUS.CANCELLED,
        },
      );
    },
  );

export const deleteBooking = (
  bookingId,
) =>
  withAsyncOperation(
    `${SERVICE}:deleteBooking`,
    async () => {
      validateBookingId(bookingId);

      return bookingRepository.deleteBooking(
        bookingId,
      );
    },
  );

export const updateBookingStatus = (
  bookingId,
  status,
) =>
  withAsyncOperation(
    `${SERVICE}:updateBookingStatus`,
    async () => {
      validateBookingId(bookingId);

      validateBookingStatus(status);

      return bookingRepository.updateBooking(
        bookingId,
        {
          status,
        },
      );
    },
  );
  /* -------------------------------------------------------------------------- */
/*                              Business Rules                                */
/* -------------------------------------------------------------------------- */

export const checkSlotAvailability = (
  barber,
  date,
  slot,
) =>
  withAsyncOperation(
    `${SERVICE}:checkSlotAvailability`,
    async () => {
      const bookings =
        await bookingRepository.findBySlot(
          barber,
          date,
          slot,
        );

      return !bookings.some(
        (booking) =>
          booking.status !==
          BOOKING_STATUS.CANCELLED,
      );
    },
  );

export const checkUserSlotConflict = (
  userId,
  date,
  slot,
) =>
  withAsyncOperation(
    `${SERVICE}:checkUserSlotConflict`,
    async () => {
      const bookings =
        await bookingRepository.findUserConflicts(
          userId,
          date,
          slot,
        );

      return bookings.some(
        (booking) =>
          booking.status !==
          BOOKING_STATUS.CANCELLED,
      );
    },
  );

export const getBookedSlots = (
  barber,
  date,
) =>
  withAsyncOperation(
    `${SERVICE}:getBookedSlots`,
    async () => {
      const bookings =
        await bookingRepository.findBookedSlots(
          barber,
          date,
        );

      return bookings
        .filter(
          (booking) =>
            booking.status !==
            BOOKING_STATUS.CANCELLED,
        )
        .map(
          (booking) =>
            booking.slot,
        );
    },
  );
  /* -------------------------------------------------------------------------- */
/*                                Realtime                                    */
/* -------------------------------------------------------------------------- */

export const subscribeBookings = (
  user,
  profile,
  onData,
  onError,
) => {
  if (!user || !profile) {
    onData([]);
    return () => {};
  }

  if (
    profile.role ===
    ROLES.ADMIN
  ) {
    return bookingRepository.subscribeToBookings(
      onData,
      onError,
    );
  }

  if (
    profile.role ===
    ROLES.BARBER
  ) {
    return bookingRepository.subscribeToBarberBookings(
      profile.name,
      onData,
      onError,
    );
  }

  return bookingRepository.subscribeToUserBookings(
    user.uid,
    onData,
    onError,
  );
};

export const subscribeBarberBookings = (
  barber,
  onData,
  onError,
) =>
  bookingRepository.subscribeToBarberBookings(
    barber,
    onData,
    onError,
  );

/* -------------------------------------------------------------------------- */
/*                                Analytics                                   */
/* -------------------------------------------------------------------------- */

export const getBookingAnalytics = (
  bookings = [],
) => {
  const totalBookings =
    bookings.length;

  const upcomingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        BOOKING_STATUS.CONFIRMED,
    ).length;

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        BOOKING_STATUS.COMPLETED,
    ).length;

  const cancelledBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        BOOKING_STATUS.CANCELLED,
    ).length;

  const pendingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        BOOKING_STATUS.PENDING,
    ).length;

  const totalRevenue =
    bookings
      .filter(
        (booking) =>
          booking.status ===
          BOOKING_STATUS.COMPLETED,
      )
      .reduce(
        (sum, booking) =>
          sum +
          (booking.adminRevenue ||
            0),
        0,
      );

  const totalBarberEarnings =
    bookings
      .filter(
        (booking) =>
          booking.status ===
          BOOKING_STATUS.COMPLETED,
      )
      .reduce(
        (sum, booking) =>
          sum +
          (booking.barberEarning ||
            0),
        0,
      );

  const totalSpent =
    bookings
      .filter(
        (booking) =>
          booking.status ===
          BOOKING_STATUS.COMPLETED,
      )
      .reduce(
        (sum, booking) =>
          sum +
          (booking.servicePrice ||
            0),
        0,
      );

  const completionRate =
    totalBookings === 0
      ? 0
      : Number(
          (
            (completedBookings /
              totalBookings) *
            100
          ).toFixed(1),
        );

  const cancellationRate =
    totalBookings === 0
      ? 0
      : Number(
          (
            (cancelledBookings /
              totalBookings) *
            100
          ).toFixed(1),
        );

  return {
    totalBookings,
    upcomingBookings,
    pendingBookings,
    completedBookings,
    cancelledBookings,
    totalRevenue,
    totalBarberEarnings,
    totalSpent,
    completionRate,
    cancellationRate,
  };
};