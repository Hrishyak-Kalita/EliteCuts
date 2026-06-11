import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import TimeSlots from "./TimeSlots";

import { useProfile } from "../../context/ProfileContext";

import { useBookings } from "../../context/BookingContext";

import { useBarber } from "../../context/BarberContext";

import { formatCurrency } from "../../utils/formatCurrency";

const BookingForm = ({ selectedService }) => {
  const navigate = useNavigate();

  const { profileData } = useProfile();

  const { addBooking, bookings, hasUserSlotConflict } = useBookings();

  const { availableBarbers = [] } = useBarber();

  // FILTER BARBERS

  const filteredBarbers = availableBarbers.filter(
    (barber) =>
      barber.availability !== false &&
      barber.skills?.includes(selectedService?.title),
  );

  const [selectedSlot, setSelectedSlot] = useState("");

  const [selectedBarber, setSelectedBarber] = useState(null);

  const [selectedDate, setSelectedDate] = useState("");

  const [bookedSlots, setBookedSlots] = useState([]);

  // RESET BARBER

  useEffect(() => {
    if (
      selectedBarber &&
      !filteredBarbers.find((barber) => barber.id === selectedBarber.id)
    ) {
      setSelectedBarber(null);
    }
  }, [filteredBarbers, selectedBarber]);

  // AUTO SELECT

  useEffect(() => {
    if (filteredBarbers.length > 0 && !selectedBarber) {
      setSelectedBarber(filteredBarbers[0]);
    }
  }, [filteredBarbers, selectedBarber]);

  // FILTER SLOTS

  useEffect(() => {
    if (!selectedBarber || !selectedDate) {
      setBookedSlots([]);

      return;
    }

    const filteredSlots = bookings
      .filter(
        (booking) =>
          booking.barber === selectedBarber.name &&
          booking.date === selectedDate &&
          booking.status !== "Cancelled",
      )
      .map((booking) => booking.slot);

    setBookedSlots(filteredSlots);
  }, [bookings, selectedBarber, selectedDate]);

  // HANDLE BOOKING

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!profileData?.phone) {
      toast.error("Please complete your profile first");

      return;
    }

    if (!selectedBarber || !selectedDate || !selectedSlot) {
      toast.error("Please fill all booking details");

      return;
    }

    if (selectedBarber.availability === false) {
      toast.error("Selected barber is currently unavailable");

      return;
    }

    if (bookedSlots.includes(selectedSlot)) {
      toast.error("This slot is already booked");

      return;
    }

    const userConflict = await hasUserSlotConflict(selectedDate, selectedSlot);

    if (userConflict) {
      toast.error("You already have another booking at this slot");

      return;
    }

    try {
      const bookingData = {
        userId: profileData?.uid,

        userName: profileData?.name,

        customerPhone: profileData?.phone,

        service: selectedService?.title,

        servicePrice: selectedService?.price,

        duration: selectedService?.duration,

        barber: selectedBarber.name,

        barberId: selectedBarber.id || selectedBarber.uid || "",

        barberPhoto: selectedBarber.photoURL || "",

        date: selectedDate,

        slot: selectedSlot,

        bookingStatus: "confirmed",

        paymentStatus: "pending",

        cancelledBy: null,

        cancellationReason: "",

        barberEarning: Math.floor(selectedService?.price * 0.7),

        adminRevenue: Math.floor(selectedService?.price * 0.3),

        createdAt: new Date().toISOString(),

        updatedAt: new Date().toISOString(),
      };

      await addBooking(bookingData);

      toast.success("Booking confirmed successfully");

      setSelectedDate("");

      setSelectedSlot("");

      navigate("/upcoming-bookings");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="glass rounded-3xl p-6 md:p-8">
      <h2 className="text-3xl font-bold mb-8">Confirm Booking</h2>

      <form onSubmit={handleBooking} className="space-y-8">
        {/* SERVICE */}

        <div>
          <label className="block mb-3 text-gray-400">Selected Service</label>

          <input
            type="text"
            value={selectedService?.title || ""}
            disabled
            className="w-full bg-black/20 border border-white/10 rounded-2xl px-5 py-4"
          />
        </div>

        {/* BARBERS */}

        <div>
          <label className="block mb-3 text-gray-400">Select Barber</label>

          {filteredBarbers.length === 0 ? (
            <div className="glass rounded-2xl p-5 text-gray-400">
              No barbers available for this service.
            </div>
          ) : (
            <select
              value={selectedBarber?.id || ""}
              onChange={(e) => {
                const barber = filteredBarbers.find(
                  (item) => item.id === e.target.value,
                );

                setSelectedBarber(barber);

                setSelectedSlot("");
              }}
              className="w-full bg-[#111111] border border-white/10 rounded-2xl px-5 py-4 outline-none text-white"
            >
              <option value="">Choose Barber</option>

              {filteredBarbers.map((barber) => (
                <option key={barber.id} value={barber.id}>
                  {barber.name} •{" "}
                  {barber.specialization || "Professional Barber"}
                </option>
              ))}
            </select>
          )}

          {/* SELECTED BARBER */}

          {selectedBarber && (
            <div className="mt-5 glass rounded-3xl p-6 border border-orange-500/20">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <img
                  src={
                    selectedBarber.photoURL ||
                    `https://ui-avatars.com/api/?name=${
                      selectedBarber.name
                    }&background=f97316&color=fff`
                  }
                  alt={selectedBarber.name}
                  className="w-24 h-24 rounded-3xl object-cover border-2 border-orange-500"
                />

                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">
                    {selectedBarber.name}
                  </h3>

                  <p className="text-orange-400 mb-4">
                    {selectedBarber.specialization || "Professional Barber"}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <div className="bg-black/20 px-4 py-2 rounded-full text-sm text-gray-300">
                      💼 {selectedBarber.experience || "N/A"} Years Experience
                    </div>

                    <div className="bg-yellow-500/10 text-yellow-400 px-4 py-2 rounded-full text-sm">
                      ★ {selectedBarber.averageRating || 4.8} Rating
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* DATE */}

        <div>
          <label className="block mb-3 text-gray-400">Select Date</label>

          <input
            type="date"
            min={(() => {
              const now = new Date();

              const indiaNow = new Date(
                now.toLocaleString("en-US", {
                  timeZone: "Asia/Kolkata",
                }),
              );

              const year = indiaNow.getFullYear();

              const month = String(indiaNow.getMonth() + 1).padStart(2, "0");

              const day = String(indiaNow.getDate()).padStart(2, "0");

              return `${year}-${month}-${day}`;
            })()}
            value={selectedDate}
            onChange={(e) => {
              setSelectedSlot("");

              setSelectedDate(e.target.value);
            }}
            className="w-full bg-transparent border border-white/10 rounded-2xl px-5 py-4 outline-none [&::-webkit-calendar-picker-indicator]:invert"
          />
        </div>

        {/* SLOTS */}

        <div>
          <label className="block mb-4 text-gray-400">Available Slots</label>

          <TimeSlots
            selectedSlot={selectedSlot}
            setSelectedSlot={setSelectedSlot}
            bookedSlots={bookedSlots}
            selectedDate={selectedDate}
            selectedBarber={selectedBarber}
          />
        </div>

        {/* SUMMARY */}

        <div className="glass rounded-3xl p-6">
          <h3 className="text-2xl font-semibold mb-6">Booking Summary</h3>

          <div className="space-y-4 text-gray-300">
            <div className="flex justify-between">
              <span>Service</span>

              <span>{selectedService?.title}</span>
            </div>

            <div className="flex justify-between">
              <span>Barber</span>

              <span>{selectedBarber?.name || "Not Selected"}</span>
            </div>

            <div className="flex justify-between">
              <span>Date</span>

              <span>{selectedDate || "Not Selected"}</span>
            </div>

            <div className="flex justify-between">
              <span>Slot</span>

              <span>{selectedSlot || "Not Selected"}</span>
            </div>

            <div className="flex justify-between">
              <span>Price</span>

              <span>{formatCurrency(selectedService?.price)}</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-orange-500 hover:bg-orange-600 py-4 rounded-2xl font-semibold transition">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
