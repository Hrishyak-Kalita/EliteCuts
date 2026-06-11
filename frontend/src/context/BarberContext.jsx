
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  collection,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import { useProfile } from "./ProfileContext";

import { db } from "../services/firebase";

const BarberContext =
  createContext();

export const useBarber =
  () =>
    useContext(
      BarberContext,
    );

const BarberProvider = ({
  children,
}) => {

  const {
    profileData,
    loading,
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

  // BARBER BOOKINGS

  useEffect(() => {

    if (
      loading ||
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

    const q = query(
      collection(
        db,
        "bookings",
      ),

      where(
        "barber",
        "==",
        profileData.name,
      ),
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const bookings =
            [];

          snapshot.forEach(
            (docItem) => {

              bookings.push({
                id:
                  docItem.id,

                ...docItem.data(),
              });
            },
          );

          setAssignedBookings(
            bookings,
          );

          setBarberLoading(
            false,
          );
        },

        (error) => {

          console.log(
            error,
          );

          setBarberLoading(
            false,
          );
        },
      );

    return () =>
      unsubscribe();

  }, [
    profileData,
    loading,
  ]);

  // AVAILABLE BARBERS

  useEffect(() => {

    const q = query(
      collection(
        db,
        "users",
      ),

      where(
        "role",
        "==",
        "barber",
      ),
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const barbers =
            [];

          snapshot.forEach(
            (docItem) => {

              const barber =
                docItem.data();

              // PRODUCTION FILTERS

              if (
                barber.role !== "barber" ||

                barber.availability === false ||

                barber.accountStatus === "suspended" ||

                barber.approvalStatus !== "approved"
              ) {

                return;
              }

              barbers.push({
                id:
                  docItem.id,

                ...barber,
              });
            },
          );

          setAvailableBarbers(
            barbers,
          );
        },

        (error) => {

          console.log(
            error,
          );
        },
      );

    return () =>
      unsubscribe();

  }, []);

  return (
    <BarberContext.Provider
      value={{
        assignedBookings,

        availableBarbers,

        barberLoading,
      }}
    >

      {children}

    </BarberContext.Provider>
  );
};

export default BarberProvider;
