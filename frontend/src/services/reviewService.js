import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "./firebase";

// CREATE REVIEW

export const createReview =
  async (reviewData) => {
    try {
      await addDoc(
        collection(
          db,
          "reviews"
        ),
        reviewData
      );

    } catch (error) {
      console.log(error);

      throw error;
    }
  };

// GET BARBER REVIEWS

export const getBarberReviews =
  async (barberId) => {
    try {
      const q = query(
        collection(db, "reviews"),

        where(
          "barberId",
          "==",
          barberId
        )
      );

      const snapshot =
        await getDocs(q);

      const reviews = [];

      snapshot.forEach((doc) => {
        reviews.push({
          id: doc.id,

          ...doc.data(),
        });
      });

      return reviews;

    } catch (error) {
      console.log(error);

      return [];
    }
  };