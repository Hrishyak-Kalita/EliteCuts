import {
  reviewsCollection,
  reviewDoc,
} from "../lib/firebaseRefs";

import {
  createQuery,
  filters,
} from "../lib/queryBuilder";

import * as repository from "./baseRepository";

/**
 * =====================================================
 * Review Repository
 * =====================================================
 *
 * Firestore persistence layer.
 *
 * Responsibilities
 * ----------------
 * ✔ CRUD
 * ✔ Queries
 * ✔ Realtime subscriptions
 *
 * No business logic.
 */

/* -------------------------------------------------------------------------- */
/*                                   CRUD                                     */
/* -------------------------------------------------------------------------- */

export const createReview = (review) =>
  repository.create(
    reviewsCollection,
    review,
  );

export const getReviewById = (reviewId) =>
  repository.findById(
    reviewDoc(reviewId),
  );

export const deleteReview = (reviewId) =>
  repository.remove(
    reviewDoc(reviewId),
  );

/* -------------------------------------------------------------------------- */
/*                              Query Builders                                */
/* -------------------------------------------------------------------------- */

const barberReviewsQuery = (barberId) =>
  createQuery(
    reviewsCollection,
    filters.equals(
      "barberId",
      barberId,
    ),
  );

/* -------------------------------------------------------------------------- */
/*                                  Queries                                   */
/* -------------------------------------------------------------------------- */

export const getBarberReviews = (
  barberId,
) =>
  repository.find(
    barberReviewsQuery(
      barberId,
    ),
  );

export const countBarberReviews = (
  barberId,
) =>
  repository.count(
    barberReviewsQuery(
      barberId,
    ),
  );

/* -------------------------------------------------------------------------- */
/*                                Realtime                                    */
/* -------------------------------------------------------------------------- */

export const subscribeBarberReviews = (
  barberId,
  callback,
  onError,
) =>
  repository.subscribe(
    barberReviewsQuery(
      barberId,
    ),
    callback,
    onError,
  );