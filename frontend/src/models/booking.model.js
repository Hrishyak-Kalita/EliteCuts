import { BOOKING_STATUS } from "../constants/bookingStatus";
import { PAYMENT_STATUS } from "../constants/paymentStatus";

export const createBookingModel = (data = {}) => ({
  userId: "",

  userName: "",

  userEmail: "",

  customerPhone: "",

  barberId: "",

  barberName: "",

  barberPhoto: "",

  serviceId: "",

  serviceName: "",

  servicePrice: 0,

  duration: 0,

  date: "",

  slot: "",

  bookingStatus: BOOKING_STATUS.PENDING,

  paymentStatus: PAYMENT_STATUS.PENDING,

  cancelledBy: null,

  cancellationReason: "",

  adminRevenue: 0,

  barberRevenue: 0,

  notes: "",

  createdAt: null,

  updatedAt: null,

  ...data,
});