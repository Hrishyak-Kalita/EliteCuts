
import {
  addDoc,
  collection,
  serverTimestamp,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "./firebase";

// CREATE BOOKING

export const createBooking = async (
  bookingData,
) => {

  const docRef = await addDoc(
    collection(db, "bookings"),
    {
      ...bookingData,

      createdAt:
        serverTimestamp(),
    },
  );

  return docRef.id;
};

// GET USER BOOKINGS

export const getUserBookings =
  async (uid) => {

    const q = query(
      collection(
        db,
        "bookings",
      ),

      where(
        "userId",
        "==",
        uid,
      ),
    );

    const querySnapshot =
      await getDocs(q);

    const bookings = [];

    querySnapshot.forEach(
      (doc) => {

        bookings.push({
          id: doc.id,

          ...doc.data(),
        });
      },
    );

    return bookings;
  };

// GET ALL BOOKINGS

export const getAllBookings =
  async () => {

    const querySnapshot =
      await getDocs(
        collection(
          db,
          "bookings",
        ),
      );

    const bookings = [];

    querySnapshot.forEach(
      (doc) => {

        bookings.push({
          id: doc.id,

          ...doc.data(),
        });
      },
    );

    return bookings;
  };

// GET BARBER BOOKINGS

export const getBarberBookings =
  async (barberName) => {

    const q = query(
      collection(
        db,
        "bookings",
      ),

      where(
        "barber",
        "==",
        barberName,
      ),
    );

    const querySnapshot =
      await getDocs(q);

    const bookings = [];

    querySnapshot.forEach(
      (doc) => {

        bookings.push({
          id: doc.id,

          ...doc.data(),
        });
      },
    );

    return bookings;
  };

// DELETE BOOKING

export const cancelBooking =
  async (bookingId) => {

    await deleteDoc(
      doc(
        db,
        "bookings",
        bookingId,
      ),
    );
  };

// CHECK SLOT AVAILABILITY

export const checkSlotAvailability =
  async (
    barber,
    date,
    slot,
  ) => {

    const q = query(
      collection(
        db,
        "bookings",
      ),

      where(
        "barber",
        "==",
        barber,
      ),

      where(
        "date",
        "==",
        date,
      ),

      where(
        "slot",
        "==",
        slot,
      ),
    );

    const querySnapshot =
      await getDocs(q);

    return querySnapshot.empty;
  };



// CHECK USER SLOT CONFLICT

export const checkUserSlotConflict =
  async (
    userId,
    date,
    slot,
  ) => {

    const q = query(
      collection(
        db,
        "bookings",
      ),

      where(
        "userId",
        "==",
        userId,
      ),

      where(
        "date",
        "==",
        date,
      ),

      where(
        "slot",
        "==",
        slot,
      ),
    );

    const querySnapshot =
      await getDocs(q);

    // IGNORE CANCELLED

    const activeBookings =
      querySnapshot.docs.filter(
        (doc) =>
          doc.data().status !==
          "Cancelled",
      );

    return (
      activeBookings.length > 0
    );
  };




// GET BOOKED SLOTS

export const getBookedSlots =
  async (
    barber,
    date,
  ) => {

    const q = query(
      collection(
        db,
        "bookings",
      ),

      where(
        "barber",
        "==",
        barber,
      ),

      where(
        "date",
        "==",
        date,
      ),
    );

    const querySnapshot =
      await getDocs(q);

    const bookedSlots =
      [];

    querySnapshot.forEach(
      (doc) => {

        bookedSlots.push(
          doc.data().slot,
        );
      },
    );

    return bookedSlots;
  };

// UPDATE BOOKING STATUS

export const updateBookingStatus =
  async (
    bookingId,
    status,
  ) => {

    const bookingRef = doc(
      db,
      "bookings",
      bookingId,
    );

    await updateDoc(
      bookingRef,
      {
        status,
      },
    );
  };

