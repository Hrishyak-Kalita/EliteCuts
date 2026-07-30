import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useAuth } from "./AuthContext";
import { useProfile } from "./ProfileContext";

import * as bookingService from "../services/bookingService";

import {
  BOOKING_STATUS,
} from "../constants/bookingStatus";

const BookingContext = createContext(null);

export const useBookings = () =>
  useContext(BookingContext);

export { BookingContext };

export default function BookingProvider({
  children,
}) {
  const { user } = useAuth();

  const { profileData } =
    useProfile();

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  /**
   * ----------------------------------------------------
   * Realtime Subscription
   * ----------------------------------------------------
   */

  useEffect(() => {
    if (!user) {
      setBookings([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    const unsubscribe =
      bookingService.subscribeBookings(
        user,
        profileData,

        (data) => {
          setBookings(data);
          setLoading(false);
        },

        (err) => {
          console.error(err);

          setBookings([]);
          setError(err);
          setLoading(false);
        },
      );

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [user, profileData]);

  /**
   * ----------------------------------------------------
   * Manual Refresh
   * ----------------------------------------------------
   */

  const refreshBookings =
    useCallback(async () => {
      if (!user) return;

      setLoading(true);
      setError(null);

      try {
        const data =
          await bookingService.getBookings(
            user,
            profileData,
          );

        setBookings(data);
      } catch (err) {
        console.error(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }, [user, profileData]);

  /**
   * ----------------------------------------------------
   * CRUD
   * ----------------------------------------------------
   */

  const addBooking =
    useCallback(
      async (bookingData) => {
        if (!user) {
          throw new Error(
            "User not authenticated.",
          );
        }

        return bookingService.createBooking(
          {
            ...bookingData,

            userId: user.uid,

            userEmail:
              user.email,

            userName:
              user.displayName,

            status:
              BOOKING_STATUS.CONFIRMED,
          },
        );
      },
      [user],
    );

  const removeBooking =
    useCallback(
      (bookingId) =>
        bookingService.cancelBooking(
          bookingId,
        ),
      [],
    );

  const changeBookingStatus =
    useCallback(
      (
        bookingId,
        status,
      ) =>
        bookingService.updateBookingStatus(
          bookingId,
          status,
        ),
      [],
    );

  /**
   * ----------------------------------------------------
   * Validation
   * ----------------------------------------------------
   */

  const isSlotAvailable =
    useCallback(
      (
        barber,
        date,
        slot,
      ) =>
        bookingService.checkSlotAvailability(
          barber,
          date,
          slot,
        ),
      [],
    );

  const hasUserSlotConflict =
    useCallback(
      async (
        date,
        slot,
      ) => {
        if (!user) return false;

        return bookingService.checkUserSlotConflict(
          user.uid,
          date,
          slot,
        );
      },
      [user],
    );

  const fetchBookedSlots =
    useCallback(
      (
        barber,
        date,
      ) =>
        bookingService.getBookedSlots(
          barber,
          date,
        ),
      [],
    );

  /**
   * ----------------------------------------------------
   * Analytics
   * ----------------------------------------------------
   */

  const analytics =
    useMemo(
      () =>
        bookingService.getBookingAnalytics(
          bookings,
        ),
      [bookings],
    );

  /**
   * ----------------------------------------------------
   * Context Value
   * ----------------------------------------------------
   */

  const value = useMemo(
    () => ({
      bookings,

      loading,

      error,

      refreshBookings,

      addBooking,

      removeBooking,

      changeBookingStatus,

      isSlotAvailable,

      hasUserSlotConflict,

      fetchBookedSlots,

      ...analytics,
    }),
    [
      bookings,

      loading,

      error,

      refreshBookings,

      addBooking,

      removeBooking,

      changeBookingStatus,

      isSlotAvailable,

      hasUserSlotConflict,

      fetchBookedSlots,

      analytics,
    ],
  );
  return (
    <BookingContext.Provider
      value={value}
    >
      {children}
    </BookingContext.Provider>
  );
}