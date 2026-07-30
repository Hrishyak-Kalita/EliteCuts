import { APPLICATION_STATUS } from "../constants/applicationStatus";

export const createBarberApplicationModel = (data = {}) => ({
  userId: "",

  fullName: "",

  email: "",

  phone: "",

  specialization: "",

  experience: 0,

  skills: [],

  bio: "",

  portfolioImages: [],

  status: APPLICATION_STATUS.PENDING,

  adminRemarks: "",

  reviewedBy: "",

  appliedAt: null,

  reviewedAt: null,

  ...data,
});