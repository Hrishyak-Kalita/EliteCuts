import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";

import toast from "react-hot-toast";

import { db } from "../services/firebase";

const ServiceContext =
  createContext();

export const useServices =
  () =>
    useContext(
      ServiceContext,
    );

const ServiceProvider = ({
  children,
}) => {

  const [services,
    setServices] =
    useState([]);

  const [loading,
    setLoading] =
    useState(true);

  // REALTIME SERVICES

  useEffect(() => {

    const q = query(
      collection(
        db,
        "services",
      ),
      orderBy(
        "createdAt",
        "desc",
      ),
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const servicesData =
            [];

          snapshot.forEach(
            (docItem) => {

              servicesData.push({
                id:
                  docItem.id,

                ...docItem.data(),
              });
            },
          );

          setServices(
            servicesData,
          );

          setLoading(false);
        },
        (error) => {

          console.log(error);

          setLoading(false);
        },
      );

    return () =>
      unsubscribe();

  }, []);

  // TOGGLE FEATURED

  const toggleFeatured =
    async (
      serviceId,
      currentValue,
    ) => {

      try {

        await updateDoc(
          doc(
            db,
            "services",
            serviceId,
          ),
          {
            featured:
              !currentValue,
          },
        );

        toast.success(
          !currentValue
            ? "Service marked as featured"
            : "Service removed from featured",
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to update featured status",
        );
      }
    };

  // TOGGLE ACTIVE

  const toggleActive =
    async (
      serviceId,
      currentValue,
    ) => {

      try {

        await updateDoc(
          doc(
            db,
            "services",
            serviceId,
          ),
          {
            isActive:
              !currentValue,
          },
        );

        toast.success(
          !currentValue
            ? "Service activated"
            : "Service deactivated",
        );

      } catch (error) {

        console.log(error);

        toast.error(
          "Failed to update service status",
        );
      }
    };

  return (
    <ServiceContext.Provider
      value={{
        services,

        loading,

        toggleFeatured,

        toggleActive,
      }}
    >

      {children}

    </ServiceContext.Provider>
  );
};

export default ServiceProvider;