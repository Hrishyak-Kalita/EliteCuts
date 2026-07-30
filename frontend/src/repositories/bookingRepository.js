import {
  bookingsCollection,
  bookingDoc,
} from "../lib/firebaseRefs";

import {
  createQuery,
  filters,
  sort,
} from "../lib/queryBuilder";

import * as repository from "./baseRepository";

/**
 * =====================================================
 * Booking Repository
 * =====================================================
 *
 * Firestore persistence layer.
 *
 * Responsibilities:
 * ✔ CRUD
 * ✔ Query composition
 * ✔ Realtime subscriptions
 *
 * No business logic.
 */

/* -------------------------------------------------------------------------- */
/*                                   CRUD                                     */
/* -------------------------------------------------------------------------- */

export const getBookings = () =>
  repository.find(
    createQuery(
      bookingsCollection,
      sort.desc(
        "createdAt",
      ),
    ),
  );

export const getBookingById = (bookingId) =>
  repository.findById(bookingDoc(bookingId));

export const createBooking = (booking) =>
  repository.create(
    bookingsCollection,
    booking,
  );

export const updateBooking = (
  bookingId,
  updates,
) =>
  repository.update(
    bookingDoc(bookingId),
    updates,
  );

export const deleteBooking = (
  bookingId,
) =>
  repository.remove(
    bookingDoc(bookingId),
  );

/* -------------------------------------------------------------------------- */
/*                              Query Builders                                */
/* -------------------------------------------------------------------------- */

const userBookingsQuery = (userId) =>
  createQuery(
    bookingsCollection,
    filters.equals(
      "userId",
      userId,
    ),
    sort.desc("createdAt"),
  );

const barberBookingsQuery = (barber) =>
  createQuery(
    bookingsCollection,
    filters.equals(
      "barber",
      barber,
    ),
    sort.desc("createdAt"),
  );

/* -------------------------------------------------------------------------- */
/*                                  Queries                                   */
/* -------------------------------------------------------------------------- */

export const getBookingsByUser = (
  userId,
) =>
  repository.find(
    userBookingsQuery(userId),
  );

export const getBookingsByBarber = (
  barber,
) =>
  repository.find(
    barberBookingsQuery(
      barber,
    ),
  );

export const findBySlot = (
  barber,
  date,
  slot,
) =>
  repository.find(
    createQuery(
      bookingsCollection,
      filters.equals(
        "barber",
        barber,
      ),
      filters.equals(
        "date",
        date,
      ),
      filters.equals(
        "slot",
        slot,
      ),
    ),
  );

export const findUserConflicts = (
  userId,
  date,
  slot,
) =>
  repository.find(
    createQuery(
      bookingsCollection,
      filters.equals(
        "userId",
        userId,
      ),
      filters.equals(
        "date",
        date,
      ),
      filters.equals(
        "slot",
        slot,
      ),
    ),
  );

export const findBookedSlots = (
  barber,
  date,
) =>
  repository.find(
    createQuery(
      bookingsCollection,
      filters.equals(
        "barber",
        barber,
      ),
      filters.equals(
        "date",
        date,
      ),
    ),
  );

export const countBookings = () =>
  repository.count(
    bookingsCollection,
  );

/* -------------------------------------------------------------------------- */
/*                                Realtime                                    */
/* -------------------------------------------------------------------------- */

export const subscribeToBookings = (
  callback,
  onError,
) =>
  repository.subscribe(
    createQuery(
        bookingsCollection,
        sort.desc(
            "createdAt",
        ),
    ),
    callback,
    onError,
  );

export const subscribeToUserBookings = (
  userId,
  callback,
  onError,
) =>
  repository.subscribe(
    userBookingsQuery(userId),
    callback,
    onError,
  );

export const subscribeToBarberBookings = (
  barber,
  callback,
  onError,
) =>
  repository.subscribe(
    barberBookingsQuery(
      barber,
    ),
    callback,
    onError,
  );