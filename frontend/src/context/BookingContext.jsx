
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import { useAuth } from "./AuthContext";

import { useProfile } from "./ProfileContext";

import {
  createBooking,
  cancelBooking,
  checkSlotAvailability,
  getBookedSlots,
  updateBookingStatus,
  checkUserSlotConflict,
} from "../services/bookingService";

import { db } from "../services/firebase";

const BookingContext =
  createContext();

export const useBookings =
  () =>
    useContext(
      BookingContext,
    );

const BookingProvider = ({
  children,
}) => {

  const { user } =
    useAuth();

  const {
    profileData,
  } = useProfile();

  const [bookings,
    setBookings] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  // REALTIME BOOKINGS

  useEffect(() => {

    if (
      !user ||
      !profileData
    ) {

      setBookings([]);

      setLoading(false);

      return;
    }

    let bookingsQuery;

    // ADMIN

    if (
      profileData.role ===
      "admin"
    ) {

      bookingsQuery =
        query(
          collection(
            db,
            "bookings",
          ),
          orderBy(
            "createdAt",
            "desc",
          ),
        );

    } else {

      // USER BOOKINGS

      bookingsQuery =
        query(
          collection(
            db,
            "bookings",
          ),
          where(
            "userId",
            "==",
            user.uid,
          ),
        );
    }

    const unsubscribe =
      onSnapshot(
        bookingsQuery,
        (snapshot) => {

          const bookingsData =
            [];

          snapshot.forEach(
            (docItem) => {

              bookingsData.push({
                id:
                  docItem.id,

                ...docItem.data(),
              });
            },
          );

          setBookings(
            bookingsData,
          );

          setLoading(false);
        },
        (error) => {

          console.log(error);

          setLoading(false);
        },
      );

    return () =>
      unsubscribe();

  }, [
    user,
    profileData,
  ]);

  // ADD BOOKING

  const addBooking =
    async (
      bookingData,
    ) => {

      try {

        const bookingId =
          await createBooking({
            ...bookingData,

            userId:
              user.uid,

            userEmail:
              user.email,

            userName:
              user.displayName,

            status:
              "Confirmed",
          });

        return bookingId;

      } catch (error) {

        console.log(error);
      }
    };

  // REMOVE BOOKING

  const removeBooking =
    async (
      bookingId,
    ) => {

      try {

        await cancelBooking(
          bookingId,
        );

      } catch (error) {

        console.log(error);
      }
    };

  // CHECK SLOT

  const isSlotAvailable =
    async (
      barber,
      date,
      slot,
    ) => {

      return await checkSlotAvailability(
        barber,
        date,
        slot,
      );
    };

  // USER CONFLICT

  const hasUserSlotConflict =
    async (
      date,
      slot,
    ) => {

      return await checkUserSlotConflict(
        user.uid,
        date,
        slot,
      );
    };

  // BOOKED SLOTS

  const fetchBookedSlots =
    async (
      barber,
      date,
    ) => {

      return await getBookedSlots(
        barber,
        date,
      );
    };

  // UPDATE STATUS

  const changeBookingStatus =
    async (
      bookingId,
      status,
    ) => {

      try {

        await updateBookingStatus(
          bookingId,
          status,
        );

      } catch (error) {

        console.log(error);
      }
    };

  // ANALYTICS

  const totalBookings =
    bookings.length;

  const upcomingBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Confirmed",
    ).length;

  const completedBookings =
    bookings.filter(
      (booking) =>
        booking.status ===
        "Completed",
    ).length;

  const totalSpent =
    bookings
      .filter(
        (booking) =>
          booking.status ===
          "Completed",
      )
      .reduce(
        (
          total,
          booking,
        ) =>
          total +
          (
            booking.servicePrice ||
            0
          ),
        0,
      );

  return (
    <BookingContext.Provider
      value={{
        bookings,

        loading,

        addBooking,

        removeBooking,

        isSlotAvailable,

        fetchBookedSlots,

        changeBookingStatus,

        totalBookings,

        upcomingBookings,

        completedBookings,

        totalSpent,

        hasUserSlotConflict,
      }}
    >

      {children}

    </BookingContext.Provider>
  );
};

export default BookingProvider;

