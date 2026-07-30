import { withAsyncOperation } from "../lib/withAsyncOperation";
import * as barberRepository from "../repositories/barberRepository";
import * as bookingRepository from "../repositories/bookingRepository";
const SERVICE = "BarberService";
/**
 * =====================================================
 * Barber Service
 * =====================================================
 *
 * Business logic only.
 */

/* -------------------------------------------------------------------------- */
/*                           Available Barbers                                */
/* -------------------------------------------------------------------------- */

export const getAvailableBarbers = () =>
  withAsyncOperation(
    `${SERVICE}:getAvailableBarbers`,
    async () => {
      const barbers =
        await barberRepository.getAvailableBarbers();

      const enriched =
        await Promise.all(
          barbers
            .filter(
              (barber) =>
                barber.availability !== false,
            )
            .map(async (barber) => {
              const rating =
                await getBarberRating(
                  barber.uid,
                );

              return {
                ...barber,

                ...rating,

                workingHours:
                  barber.workingHours ?? {
                    start: "10:00",
                    end: "19:00",
                  },

                maxBookingsPerDay:
                  barber.maxBookingsPerDay ??
                  8,

                unavailableDates:
                  barber.unavailableDates ??
                  [],
              };
            }),
        );

      return enriched;
    },
  );

/* -------------------------------------------------------------------------- */
/*                           Assigned Bookings                                */
/* -------------------------------------------------------------------------- */

export const getAssignedBookings = (
  barberName,
) =>
  withAsyncOperation(
    `${SERVICE}:getAssignedBookings`,
    () =>
      bookingRepository.getBookingsByBarber(
        barberName,
      ),
  );

/* -------------------------------------------------------------------------- */
/*                                Realtime                                    */
/* -------------------------------------------------------------------------- */

export const subscribeAvailableBarbers = (
  callback,
  onError,
) =>
  barberRepository.subscribeAvailableBarbers(
    callback,
    onError,
  );

export const subscribeAssignedBookings = (
  barberName,
  callback,
  onError,
) =>
  bookingRepository.subscribeToBarberBookings(
    barberName,
    callback,
    onError,
  );