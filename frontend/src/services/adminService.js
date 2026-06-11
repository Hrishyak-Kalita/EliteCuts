import {
  collection,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
} from "firebase/firestore";

import { db } from "./firebase";

// GET TOTAL USERS

export const getTotalUsers =
  async () => {
    const snapshot =
      await getDocs(
        collection(db, "users")
      );

    return snapshot.size;
  };

// GET TOTAL BOOKINGS

export const getTotalBookings =
  async () => {
    const snapshot =
      await getDocs(
        collection(db, "bookings")
      );

    return snapshot.size;
  };

// GET TOTAL BARBERS

export const getTotalBarbers =
  async () => {
    const q = query(
      collection(db, "users"),

      where("role", "==", "barber")
    );

    const snapshot =
      await getDocs(q);

    return snapshot.size;
  };

// GET TOTAL REVENUE

export const getTotalRevenue =
  async () => {
    const snapshot =
      await getDocs(
        collection(db, "bookings")
      );

    let revenue = 0;

    snapshot.forEach((doc) => {
      const booking =
        doc.data();

      if (
        booking.status ===
        "Completed"
      ) {
        revenue +=
          booking.adminRevenue ||
          0;
      }
    });

    return revenue;
  };

// GET ALL USERS

export const getAllUsers =
  async () => {
    const snapshot =
      await getDocs(
        collection(db, "users")
      );

    const users = [];

    snapshot.forEach((doc) => {
      users.push({
        id: doc.id,

        ...doc.data(),
      });
    });

    return users;
  };

// PROMOTE USER TO BARBER
export const promoteToBarber =
  async (
    userId,
    barberId,
  ) => {

    const userRef = doc(
      db,
      "users",
      userId,
    );

    await updateDoc(
      userRef,
      {
        role: "barber",

        barberApproved: true,

        barberId,

        available: true,

        workingHours: {
          start: "10:00",
          end: "19:00",
        },

        maxBookingsPerDay: 8,

        unavailableDates: [],

        specialization:
          "Professional Barber",

        experience: 1,
      },
    );
  };