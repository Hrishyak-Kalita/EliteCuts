import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useProfile } from "./ProfileContext";

import * as barberService from "../services/barberService";

const BarberContext = createContext();

export const useBarber = () =>
  useContext(BarberContext);

const BarberProvider = ({
  children,
}) => {
  const {
    profileData,
    loading: profileLoading,
  } = useProfile();

  const [
    assignedBookings,
    setAssignedBookings,
  ] = useState([]);

  const [
    availableBarbers,
    setAvailableBarbers,
  ] = useState([]);

  const [
    barberLoading,
    setBarberLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState(null);

  /**
   * Refresh available barbers
   */
  const refreshBarbers =
    useCallback(async () => {
      try {
        setError(null);

        const data =
          await barberService.getAvailableBarbers();

        setAvailableBarbers(data);
      } catch (err) {
        setError(err);
      }
    }, []);

  /**
   * Refresh assigned bookings
   */
  const refreshAssignedBookings =
    useCallback(async () => {
      if (
        !profileData ||
        profileData.role !== "barber"
      ) {
        setAssignedBookings([]);

        return;
      }

      try {
        setError(null);

        const bookings =
          await barberService.getAssignedBookings(
            profileData.name,
          );

        setAssignedBookings(
          bookings,
        );
      } catch (err) {
        setError(err);
      }
    }, [profileData]);

  /**
   * Available barbers realtime
   */
  useEffect(() => {
    setBarberLoading(true);

    const unsubscribe =
      barberService.subscribeAvailableBarbers(
        (barbers) => {
          setAvailableBarbers(
            barbers,
          );

          setBarberLoading(
            false,
          );
        },
        (err) => {
          setError(err);

          setBarberLoading(
            false,
          );
        },
      );

    return unsubscribe;
  }, []);

  /**
   * Assigned bookings realtime
   */
  useEffect(() => {
    if (
      profileLoading ||
      !profileData
    ) {
      return;
    }

    if (
      profileData.role !==
      "barber"
    ) {
      setAssignedBookings([]);

      return;
    }

    setBarberLoading(true);

    const unsubscribe =
      barberService.subscribeAssignedBookings(
        profileData.name,
        (bookings) => {
          setAssignedBookings(
            bookings,
          );

          setBarberLoading(
            false,
          );
        },
        (err) => {
          setError(err);

          setBarberLoading(
            false,
          );
        },
      );

    return unsubscribe;
  }, [
    profileData,
    profileLoading,
  ]);

  const value =
    useMemo(
      () => ({
        assignedBookings,

        availableBarbers,

        barberLoading,

        error,

        refreshBarbers,

        refreshAssignedBookings,
      }),
      [
        assignedBookings,
        availableBarbers,
        barberLoading,
        error,
        refreshBarbers,
        refreshAssignedBookings,
      ],
    );

  return (
    <BarberContext.Provider
      value={value}
    >
      {children}
    </BarberContext.Provider>
  );
};

export default BarberProvider;