import { withAsyncOperation } from "../lib/withAsyncOperation";

import * as reviewRepository from "../repositories/reviewRepository";

const SERVICE = "ReviewService";

/**
 * =====================================================
 * Review Service
 * =====================================================
 *
 * Business logic only.
 *
 * No Firestore SDK.
 */

export const createReview = (review) =>
  withAsyncOperation(
    `${SERVICE}:createReview`,
    () =>
      reviewRepository.createReview(
        review,
      ),
  );

export const getBarberReviews = (barberId) =>
  withAsyncOperation(
    `${SERVICE}:getBarberReviews`,
    () =>
      reviewRepository.getBarberReviews(
        barberId,
      ),
  );

export const getBarberRating = (barberId) =>
  withAsyncOperation(
    `${SERVICE}:getBarberRating`,
    async () => {
      const reviews =
        await reviewRepository.getBarberReviews(
          barberId,
        );

      if (!reviews.length) {
        return {
          averageRating: 4.8,
          totalReviews: 0,
        };
      }

      const total =
        reviews.reduce(
          (sum, review) =>
            sum + review.rating,
          0,
        );

      return {
        averageRating: Number(
          (
            total /
            reviews.length
          ).toFixed(1),
        ),
        totalReviews:
          reviews.length,
      };
    },
  );

export const subscribeBarberReviews = (
  barberId,
  callback,
  onError,
) =>
  reviewRepository.subscribeBarberReviews(
    barberId,
    callback,
    onError,
  );