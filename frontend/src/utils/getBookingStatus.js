
const getBookingStatus = (booking) => {

  const status =
    booking?.bookingStatus ||
    booking?.status ||
    "confirmed";

  return status.toLowerCase();
};

export default getBookingStatus;

