import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  collection,
  onSnapshot,
  query,
} from "firebase/firestore";

import {
  promoteToBarber,
} from "../services/adminService";

import { db } from "../services/firebase";

const AdminContext =
  createContext();

export const useAdmin =
  () =>
    useContext(
      AdminContext,
    );

const AdminProvider = ({
  children,
}) => {

  const [users,
    setUsers] =
    useState([]);

  const [bookings,
    setBookings] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  // REALTIME USERS

  useEffect(() => {

    const q = query(
      collection(
        db,
        "users",
      ),
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const usersData =
            [];

          snapshot.forEach(
            (docItem) => {

              usersData.push({
                id:
                  docItem.id,

                ...docItem.data(),
              });
            },
          );

          setUsers(
            usersData,
          );

          setLoading(
            false,
          );
        },
        (error) => {

          console.log(error);

          setLoading(
            false,
          );
        },
      );

    return () =>
      unsubscribe();

  }, []);

  // REALTIME BOOKINGS

  useEffect(() => {

    const q = query(
      collection(
        db,
        "bookings",
      ),
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const bookingsData =
            [];

          snapshot.forEach(
            (docItem) => {

              bookingsData.push({
                id:
                  docItem.id,

                ...docItem.data(),
              });
            },
          );

          setBookings(
            bookingsData,
          );
        },
        (error) => {

          console.log(error);
        },
      );

    return () =>
      unsubscribe();

  }, []);

  // ANALYTICS

  const analytics =
    useMemo(() => {

      const totalUsers =
        users.filter(
          (user) =>
            user.role ===
            "user",
        ).length;

      const totalBarbers =
        users.filter(
          (user) =>
            user.role ===
            "barber",
        ).length;

      const totalBookings =
        bookings.length;

      const totalRevenue =
        bookings
          .filter(
            (booking) =>
              booking.status ===
              "Completed",
          )
          .reduce(
            (
              total,
              booking,
            ) =>
              total +
              (
                booking.adminRevenue ||
                0
              ),
            0,
          );

      return {
        totalUsers,

        totalBarbers,

        totalBookings,

        totalRevenue,
      };

    }, [
      users,
      bookings,
    ]);

  // PROMOTE USER

  const handlePromoteBarber =
    async (userId) => {

      try {

        const barberId =
          Date.now();

        await promoteToBarber(
          userId,
          barberId,
        );

      } catch (error) {

        console.log(error);
      }
    };

  return (
    <AdminContext.Provider
      value={{
        users,

        bookings,

        analytics,

        loading,

        handlePromoteBarber,
      }}
    >

      {children}

    </AdminContext.Provider>
  );
};

export default AdminProvider;