import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  doc,
  updateDoc,
  onSnapshot,
} from "firebase/firestore";

import { db } from "../services/firebase";

import { useAuth } from "./AuthContext";

const ProfileContext =
  createContext();

export const useProfile =
  () =>
    useContext(
      ProfileContext
    );

const ProfileProvider = ({
  children,
}) => {

  const { user } =
    useAuth();

  const [profileData,
    setProfileData] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  // REALTIME PROFILE

  useEffect(() => {

    if (!user) {

      setProfileData(null);

      setLoading(false);

      return;
    }

    const userRef =
      doc(
        db,
        "users",
        user.uid
      );

    const unsubscribe =
      onSnapshot(
        userRef,

        (snapshot) => {

          if (
            snapshot.exists()
          ) {

            setProfileData(
              snapshot.data()
            );

          } else {

            setProfileData(
              null
            );
          }

          setLoading(false);
        },

        (error) => {

          console.log(
            "PROFILE REALTIME ERROR:",
            error
          );

          setLoading(false);
        },
      );

    return () =>
      unsubscribe();

  }, [user]);

  // UPDATE PROFILE

  const updateProfileData =
    async (
      updatedData
    ) => {

      try {

        if (!user) {
          return;
        }

        const userRef =
          doc(
            db,
            "users",
            user.uid
          );

        await updateDoc(
          userRef,
          updatedData
        );

      } catch (error) {

        console.log(
          "PROFILE UPDATE ERROR:",
          error
        );
      }
    };

  return (
    <ProfileContext.Provider
      value={{
        profileData,

        setProfileData,

        updateProfileData,

        loading,
      }}
    >

      {children}

    </ProfileContext.Provider>
  );
};

export default ProfileProvider;