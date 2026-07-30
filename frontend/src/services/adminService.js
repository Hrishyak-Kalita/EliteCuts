import {
  getDocs,
  updateDoc,
} from "firebase/firestore";

import { mapSnapshot } from "../lib/firestoreMapper";

import {
  bookingsCollection,
  usersCollection,
  userDoc,
} from "../lib/firebaseRefs";

import {
  createQuery,
  filters,
} from "../lib/queryBuilder";

import { BOOKING_STATUS } from "../constants/bookingStatus";
import { ROLES } from "../constants/roles";

const SERVICE = "AdminService";

/**
 * =====================================================
 * Dashboard Statistics
 * =====================================================
 */

export const getDashboardStats = () =>
  withFirestoreError(
    `${SERVICE}:getDashboardStats`,

    async () => {
      const [
        usersSnapshot,
        bookingsSnapshot,
        barbersSnapshot,
      ] = await Promise.all([
        getDocs(usersCollection),

        getDocs(bookingsCollection),

        getDocs(
          createQuery(
            usersCollection,
            filters.equals(
              "role",
              ROLES.BARBER,
            ),
          ),
        ),
      ]);

      const bookings =
        mapSnapshot(bookingsSnapshot);

      const totalRevenue =
        bookings.reduce(
          (sum, booking) =>
            booking.status ===
            BOOKING_STATUS.COMPLETED
              ? sum +
                (booking.adminRevenue ??
                  0)
              : sum,
          0,
        );

      return {
        totalUsers:
          usersSnapshot.size,

        totalBookings:
          bookingsSnapshot.size,

        totalBarbers:
          barbersSnapshot.size,

        totalRevenue,
      };
    },
  );

/**
 * =====================================================
 * Users
 * =====================================================
 */

export const getAllUsers = () =>
  withFirestoreError(
    `${SERVICE}:getAllUsers`,

    async () => {
      const snapshot =
        await getDocs(
          usersCollection,
        );

      return mapSnapshot(snapshot);
    },
  );

/**
 * =====================================================
 * Promote User
 * =====================================================
 */

export const promoteToBarber = (
  userId,
  barberId,
) =>
  withFirestoreError(
    `${SERVICE}:promoteToBarber`,

    async () => {
      await updateDoc(
        userDoc(userId),
        {
          role: ROLES.BARBER,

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
    },
  );