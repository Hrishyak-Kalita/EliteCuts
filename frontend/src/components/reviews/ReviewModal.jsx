import {
  useState,
} from "react";

import {
  X,
  Star,
} from "lucide-react";

import toast from "react-hot-toast";

import { useReviews } from "../../contexts/ReviewContext";

import { useProfile } from "../../contexts/ProfileContext";

const ReviewModal = ({
  booking,

  onClose,
}) => {
  const { submitReview } =
    useReviews();

  const { profileData } =
    useProfile();

  const [rating,
    setRating] =
    useState(5);

  const [review,
    setReview] =
    useState("");

  const [loading,
    setLoading] =
    useState(false);

  // SUBMIT REVIEW

  const handleSubmit =
    async (e) => {
      e.preventDefault();


      try {
        setLoading(true);

        const reviewData =
          {
            barberId:
              booking?.barberId,

            barberName:
              booking?.barber,

            userId:
              profileData?.uid,

            userName:
              profileData?.name,

            rating,

            review,

            createdAt:
              new Date().toISOString(),
          };

        await submitReview(
          reviewData
        );

        toast.success(
          "Review submitted successfully"
        );

        onClose();

      } catch (error) {
        toast.error(
          error.message
        );
      }

      setLoading(false);
    };

  return (
    <div className="fixed inset-0 bg-black/70 z-[200] flex items-center justify-center px-4">

      <div className="glass rounded-[32px] w-full max-w-2xl p-8 relative border border-white/10">

        {/* CLOSE */}

        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl hover:bg-white/5 transition"
        >

          <X size={24} />

        </button>

        {/* HEADER */}

        <div className="mb-10">

          <h2 className="text-4xl font-bold mb-3">

          How Was Your Experience?

          </h2>

          <p className="text-gray-400">

            Share your grooming experience with{" "}
            <span className="text-orange-400">

              {booking?.barber}

            </span>

          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-8"
        >

          {/* STARS */}

          <div>

            <label className="block mb-4 text-gray-400">

              Your Rating

            </label>

            <div className="flex gap-3">

              {[1, 2, 3, 4, 5].map(
                (star) => (

                  <button
                    type="button"
                    key={star}
                    onClick={() =>
                      setRating(
                        star
                      )
                    }
                    className="transition"
                  >

                    <Star
                      size={38}
                      className={`${
                        rating >= star
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-500"
                      }`}
                    />

                  </button>

                )
              )}

            </div>

          </div>

          {/* REVIEW */}

          <div>

            <label className="block mb-4 text-gray-400">

              Write Review

            </label>

            <textarea
              rows={6}
              value={review}
              onChange={(e) =>
                setReview(
                  e.target.value
                )
              }
              placeholder="Optional feedback..."
              className="w-full bg-transparent border border-white/10 rounded-3xl px-5 py-5 outline-none resize-none"
            />

          </div>

          {/* BUTTON */}

          <button
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-2xl font-semibold disabled:opacity-50"
          >

            {loading
              ? "Submitting..."
              : "Submit Review"}

          </button>

        </form>

      </div>

    </div>
  );
};

export default ReviewModal;