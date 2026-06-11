import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "./firebase";

import {
  getBarberReviews,
} from "./reviewService";

// GET AVAILABLE BARBERS

export const getAvailableBarbers =
  async () => {

    try {

      const q = query(
        collection(
          db,
          "users",
        ),

        where(
          "role",
          "==",
          "barber",
        ),
      );

      const snapshot =
        await getDocs(q);

      const barbers =
        [];

      for (const document of snapshot.docs) {

        const barber = {
          id:
            document.id,

          ...document.data(),
        };

        // ONLY AVAILABLE BARBERS

        if (
          barber.availability ===
          false
        ) {
          continue;
        }

        // GET REVIEWS

        const reviews =
          await getBarberReviews(
            barber.uid,
          );

        // AVG RATING

        const averageRating =
          reviews.length > 0
            ? (
                reviews.reduce(
                  (
                    total,
                    review,
                  ) =>
                    total +
                    review.rating,
                  0,
                ) /
                reviews.length
              ).toFixed(1)
            : 4.8;

        barbers.push({
          ...barber,

          averageRating,

          totalReviews:
            reviews.length,

          workingHours:
            barber.workingHours || {
              start:
                "10:00",

              end:
                "19:00",
            },

          maxBookingsPerDay:
            barber.maxBookingsPerDay ||
            8,

          unavailableDates:
            barber.unavailableDates ||
            [],
        });
      }

      return barbers;

    } catch (error) {

      console.log(error);

      return [];
    }
  };