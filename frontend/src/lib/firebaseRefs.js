import { collection, doc } from "firebase/firestore";

import { db } from "../services/firebase";

import { COLLECTIONS } from "../config/firestoreCollections";

import { logger } from "./logger";

logger.debug(
  "firestoreRefs",
  COLLECTIONS,
);

/**
 * =====================================================
 * Firestore Collection References
 * =====================================================
 */

export const bookingsCollection = collection(
  db,
  COLLECTIONS.BOOKINGS,
);

export const usersCollection = collection(
  db,
  COLLECTIONS.USERS,
);

export const barbersCollection = collection(
  db,
  COLLECTIONS.BARBERS,
);

export const reviewsCollection = collection(
  db,
  COLLECTIONS.REVIEWS,
);

export const servicesCollection = collection(
  db,
  COLLECTIONS.SERVICES,
);

export const notificationsCollection = collection(
  db,
  COLLECTIONS.NOTIFICATIONS,
);

/**
 * =====================================================
 * Document Helpers
 * =====================================================
 */

export const bookingDoc = (id) =>
  doc(db, COLLECTIONS.BOOKINGS, id);

export const userDoc = (id) =>
  doc(db, COLLECTIONS.USERS, id);

export const barberDoc = (id) =>
  doc(db, COLLECTIONS.BARBERS, id);

export const reviewDoc = (id) =>
  doc(db, COLLECTIONS.REVIEWS, id);

export const serviceDoc = (id) =>
  doc(db, COLLECTIONS.SERVICES, id);

export const notificationDoc = (id) =>
  doc(db, COLLECTIONS.NOTIFICATIONS, id);