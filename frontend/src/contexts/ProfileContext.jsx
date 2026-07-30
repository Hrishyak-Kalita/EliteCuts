import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useAuth } from "./AuthContext";

import * as profileService from "../services/profileService";

const ProfileContext =
  createContext(null);

export const useProfile =
  () =>
    useContext(
      ProfileContext,
    );

export default function ProfileProvider({
  children,
}) {
  const { user } =
    useAuth();

  const [
    profileData,
    setProfileData,
  ] = useState(null);

  const [
    loading,
    setLoading,
  ] = useState(true);

  useEffect(() => {
    if (!user) {
      setProfileData(null);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribe =
      profileService.subscribeProfile(
        user.uid,

        (profile) => {
          setProfileData(
            profile,
          );

          setLoading(false);
        },

        (error) => {
          console.error(
            "Profile subscription failed",
            error,
          );

          setProfileData(
            null,
          );

          setLoading(false);
        },
      );

    return unsubscribe;
  }, [user]);

  const updateProfileData =
    useCallback(
      (updates) =>
        profileService.updateProfile(
          user.uid,
          updates,
        ),
      [user],
    );

  const value =
    useMemo(
      () => ({
        profileData,

        loading,

        setProfileData,

        updateProfileData,
      }),
      [
        profileData,
        loading,
        updateProfileData,
      ],
    );

  return (
    <ProfileContext.Provider
      value={value}
    >
      {children}
    </ProfileContext.Provider>
  );
}