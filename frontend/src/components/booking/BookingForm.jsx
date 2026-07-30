import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

import TimeSlots from "./TimeSlots";
import Button from "../common/Button";

import { useProfile } from "../../contexts/ProfileContext";
import { useBookings } from "../../contexts/BookingContext";
import { useBarber } from "../../contexts/BarberContext";

import { formatCurrency } from "../../utils/formatCurrency";
import { getIndianToday } from "../../utils/time";

const BookingForm = ({ selectedService }) => {
  const navigate = useNavigate();

  const { profileData } = useProfile();

  const {
    addBooking,
    bookings,
    hasUserSlotConflict,
  } = useBookings();

  const {
    availableBarbers = [],
  } = useBarber();

  const [selectedSlot, setSelectedSlot] =
    useState("");

  const [
    selectedBarber,
    setSelectedBarber,
  ] = useState(null);

  const [selectedDate, setSelectedDate] =
    useState("");

  const [bookedSlots, setBookedSlots] =
    useState([]);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /**
   * Available barbers
   */

  const filteredBarbers = useMemo(() => {
    return availableBarbers.filter(
      (barber) =>
        barber.availability !== false &&
        barber.skills?.includes(
          selectedService?.title,
        ),
    );
  }, [
    availableBarbers,
    selectedService,
  ]);

  /**
   * Reset barber if unavailable
   */

  useEffect(() => {
    if (
      selectedBarber &&
      !filteredBarbers.find(
        (barber) =>
          barber.id === selectedBarber.id,
      )
    ) {
      setSelectedBarber(null);
      setSelectedSlot("");
    }
  }, [
    filteredBarbers,
    selectedBarber,
  ]);

  /**
   * Auto-select first barber
   */

  useEffect(() => {
    if (
      filteredBarbers.length &&
      !selectedBarber
    ) {
      setSelectedBarber(
        filteredBarbers[0],
      );
    }
  }, [
    filteredBarbers,
    selectedBarber,
  ]);

  /**
   * Booked slots
   */

  useEffect(() => {
    if (
      !selectedBarber ||
      !selectedDate
    ) {
      setBookedSlots([]);
      return;
    }

    const slots = bookings
      .filter(
        (booking) =>
          booking.barber ===
            selectedBarber.name &&
          booking.date ===
            selectedDate &&
          booking.bookingStatus !==
            "cancelled",
      )
      .map((booking) => booking.slot);

    setBookedSlots(slots);
  }, [
    bookings,
    selectedBarber,
    selectedDate,
  ]);

  /**
   * Handle booking
   */

  const handleBooking = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!profileData?.phone) {
      toast.error(
        "Please complete your profile first.",
      );
      return;
    }

    if (
      !selectedBarber ||
      !selectedDate ||
      !selectedSlot
    ) {
      toast.error(
        "Please complete all booking details.",
      );
      return;
    }

    if (
      selectedBarber.availability ===
      false
    ) {
      toast.error(
        "Selected barber is unavailable.",
      );
      return;
    }

    if (
      bookedSlots.includes(
        selectedSlot,
      )
    ) {
      toast.error(
        "Selected slot is already booked.",
      );
      return;
    }

    const userConflict =
      await hasUserSlotConflict(
        selectedDate,
        selectedSlot,
      );

    if (userConflict) {
      toast.error(
        "You already have another booking during this time.",
      );
      return;
    }

    setIsSubmitting(true);

        try {
      const bookingData = {
        userId: profileData?.uid,

        userName: profileData?.name,

        customerPhone:
          profileData?.phone,

        service:
          selectedService?.title,

        servicePrice:
          selectedService?.price,

        duration:
          selectedService?.duration,

        barber:
          selectedBarber.name,

        barberId:
          selectedBarber.id ||
          selectedBarber.uid ||
          "",

        barberPhoto:
          selectedBarber.photoURL ||
          "",

        date: selectedDate,

        slot: selectedSlot,

        bookingStatus:
          "confirmed",

        paymentStatus:
          "pending",

        cancelledBy: null,

        cancellationReason: "",

        barberEarning: Math.floor(
          (selectedService?.price || 0) *
            0.7,
        ),

        adminRevenue: Math.floor(
          (selectedService?.price || 0) *
            0.3,
        ),

        createdAt:
          new Date().toISOString(),

        updatedAt:
          new Date().toISOString(),
      };

      await addBooking(bookingData);

      toast.success(
        "Booking confirmed successfully.",
      );

      setSelectedDate("");
      setSelectedSlot("");

      navigate(
        "/upcoming-bookings",
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Failed to create booking.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const minDate =
    useMemo(
      () => getIndianToday(),
      [],
    );

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <div className="mb-8">
        <button
          type="button"
          onClick={() =>
            navigate(-1)
          }
          className="
            flex
            items-center
            gap-2
            mb-4
            text-orange-400
            hover:text-orange-300
            transition-colors
          "
        >
          <ArrowLeft size={20} />

          Back
        </button>

        <h2 className="text-3xl font-bold">
          Confirm Booking
        </h2>
      </div>

      <form
        onSubmit={handleBooking}
        className="space-y-8"
      >
        {/* SERVICE */}

        <div>
          <label className="block mb-3 text-gray-400">
            Selected Service
          </label>

          <input
            type="text"
            value={
              selectedService?.title ||
              ""
            }
            disabled
            className="
              w-full
              bg-black/20
              border
              border-white/10
              rounded-2xl
              px-5
              py-4
            "
          />
        </div>

        {/* BARBERS */}

        <div>
          <label className="block mb-3 text-gray-400">
            Select Barber
          </label>

          {filteredBarbers.length ===
          0 ? (
            <div className="glass rounded-2xl p-5 text-gray-400">
              No barbers available
              for this service.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredBarbers.map(
                (barber) => (
                  <button
                    key={barber.id}
                    type="button"
                    disabled={
                      isSubmitting
                    }
                    onClick={() => {
                      setSelectedBarber(
                        barber,
                      );

                      setSelectedSlot(
                        "",
                      );
                    }}
                    className={`
                      w-full
                      p-4
                      text-left
                      rounded-2xl
                      border
                      transition-all
                      duration-200

                      ${
                        selectedBarber?.id ===
                        barber.id
                          ? "border-orange-500 bg-orange-500/10"
                          : "border-white/10 hover:border-orange-500/40"
                      }

                      ${
                        isSubmitting
                          ? "opacity-60 cursor-not-allowed"
                          : ""
                      }
                    `}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-white">
                          {
                            barber.name
                          }
                        </h3>

                        <p className="text-sm text-gray-400">
                          {barber.specialization ||
                            "Professional Barber"}
                        </p>
                      </div>

                      {selectedBarber?.id ===
                        barber.id && (
                        <div className="text-orange-400 font-medium">
                          Selected
                        </div>
                      )}
                    </div>
                  </button>
                ),
              )}
            </div>
          )}

                  {/* SELECTED BARBER */}

        {selectedBarber && (
          <div className="mt-5 glass rounded-3xl p-6 border border-orange-500/20">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src={
                  selectedBarber.photoURL ||
                  `https://ui-avatars.com/api/?name=${selectedBarber.name}&background=f97316&color=fff`
                }
                alt={selectedBarber.name}
                className="w-24 h-24 rounded-3xl object-cover border-2 border-orange-500"
              />

              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">
                  {selectedBarber.name}
                </h3>

                <p className="text-orange-400 mb-4">
                  {selectedBarber.specialization ||
                    "Professional Barber"}
                </p>

                <div className="flex flex-wrap gap-3">
                  <div className="bg-black/20 px-4 py-2 rounded-full text-sm text-gray-300">
                    💼{" "}
                    {selectedBarber.experience ||
                      "N/A"}{" "}
                    Years Experience
                  </div>

                  <div className="bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm">
                    ★{" "}
                    {selectedBarber.averageRating ||
                      4.8}{" "}
                    Rating
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>

        {/* DATE */}

        <div>
          <label className="block mb-3 text-gray-400">
            Select Date
          </label>

          <input
            type="date"
            min={minDate}
            value={selectedDate}
            disabled={isSubmitting}
            onChange={(e) => {
              setSelectedSlot("");
              setSelectedDate(
                e.target.value,
              );
            }}
            className="
              w-full
              bg-transparent
              border
              border-white/10
              rounded-2xl
              px-5
              py-4
              outline-none
              disabled:opacity-60
              [&::-webkit-calendar-picker-indicator]:invert
            "
          />
        </div>

        {/* TIME SLOTS */}

        <div>
          <label className="block mb-4 text-gray-400">
            Available Slots
          </label>

          <TimeSlots
            selectedSlot={selectedSlot}
            setSelectedSlot={
              setSelectedSlot
            }
            bookedSlots={bookedSlots}
            selectedDate={selectedDate}
            selectedBarber={
              selectedBarber
            }
            disabled={isSubmitting}
          />
        </div>

        {/* BOOKING SUMMARY */}

        <div className="glass rounded-3xl p-6">
          <h3 className="text-2xl font-semibold mb-6">
            Booking Summary
          </h3>

          <div className="space-y-4 text-gray-300">
            <div className="flex justify-between">
              <span>Service</span>

              <span>
                {selectedService?.title}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Barber</span>

              <span>
                {selectedBarber?.name ||
                  "Not Selected"}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Date</span>

              <span>
                {selectedDate ||
                  "Not Selected"}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Slot</span>

              <span>
                {selectedSlot ||
                  "Not Selected"}
              </span>
            </div>

            <div className="flex justify-between font-semibold text-white">
              <span>Price</span>

              <span>
                {formatCurrency(
                  selectedService?.price,
                )}
              </span>
            </div>
          </div>
        </div>

        <Button
          type="submit"
          loading={isSubmitting}
          className="w-full rounded-2xl py-4"
        >
          Confirm Booking
        </Button>
      </form>
    </div>
  );
};

export default BookingForm;