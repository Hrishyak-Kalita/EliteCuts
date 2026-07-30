import {
  createContext,
  useContext,
} from "react";

import {
  createReview,
  getBarberReviews,
} from "../services/reviewService";

const ReviewContext =
  createContext();

export const useReviews = () =>
  useContext(ReviewContext);

const ReviewProvider = ({
  children,
}) => {

  // CREATE REVIEW

  const submitReview =
    async (reviewData) => {
      try {
        await createReview(
          reviewData
        );

      } catch (error) {
        console.log(error);

        throw error;
      }
    };

  // GET REVIEWS

  const fetchBarberReviews =
    async (barberId) => {
      try {
        return await getBarberReviews(
          barberId
        );

      } catch (error) {
        console.log(error);

        return [];
      }
    };

  return (
    <ReviewContext.Provider
      value={{
        submitReview,

        fetchBarberReviews,
      }}
    >

      {children}

    </ReviewContext.Provider>
  );
};

export default ReviewProvider;