export const ROUTES = Object.freeze({
  // Public
  HOME: "/",
  ABOUT: "/about",
  SERVICES: "/services",
  TEAM: "/team",
  GALLERY: "/gallery",
  CONTACT: "/contact",

  // Authentication
  LOGIN: "/login",
  SIGNUP: "/signup",

  // User
  DASHBOARD: "/dashboard",
  PROFILE: "/profile",
  UPCOMING_BOOKINGS: "/upcoming-bookings",
  COMPLETED_BOOKINGS: "/completed-bookings",
  BOOK_APPOINTMENT: "/book-appointment",

  // Barber
  BARBER_DASHBOARD: "/barber-dashboard",
  ASSIGNED_TASKS: "/assigned-tasks",
  COMPLETED_TASKS: "/completed-tasks",
  BARBER_PROFILE: "/barber-profile",
  BARBER_SCHEDULE: "/barber-schedule",
  BARBER_EARNINGS: "/barber-earnings",

  // Admin
  ADMIN_DASHBOARD: "/admin-dashboard",
  ADMIN_OPERATIONS: "/admin-operations",
  MANAGE_USERS: "/manage-users",
  MANAGE_BARBERS: "/manage-barbers",
  MANAGE_BOOKINGS: "/manage-bookings",
  MANAGE_SERVICES: "/manage-services",
  ANALYTICS: "/analytics",
});

export default ROUTES;