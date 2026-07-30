export const createReviewModel = (data = {}) => ({
  bookingId: "",

  barberId: "",

  userId: "",

  rating: 5,

  review: "",

  createdAt: null,

  ...data,
});