
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import {
  auth,
  db,
} from "../services/firebase";

const AuthContext =
  createContext();

export const useAuth =
  () =>
    useContext(
      AuthContext,
    );

const googleProvider =
  new GoogleAuthProvider();

const AuthProvider = ({
  children,
}) => {

  const [user, setUser] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  // CREATE USER PROFILE

  const createUserProfile =
    async (userData) => {

      try {

        const userRef =
          doc(
            db,
            "users",
            userData.uid,
          );

        const userSnap =
          await getDoc(
            userRef,
          );

        if (
          userSnap.exists()
        ) {
          return;
        }

        await setDoc(
          userRef,
          {
            uid:
              userData.uid,

            name:
              userData.displayName ||
              "",

            email:
              userData.email ||
              "",

            photoURL:
              userData.photoURL ||
              "",

            role:
              "user",

            approvalStatus:
              "approved",

            accountStatus:
              "active",

            availability:
              true,

            phone: "",

            gender: "",

            location: "",

            preferredBarber:
              "",

            specialization:
              "",

            experience:
              "",

            bio: "",

            skills: [],

            createdAt:
              new Date().toISOString(),

            updatedAt:
              new Date().toISOString(),
          },
        );

      } catch (error) {

        console.log(
          "PROFILE CREATION ERROR:",
          error,
        );
      }
    };

  // SIGNUP

  const signup =
    async (
      name,
      email,
      password,
    ) => {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );

      await updateProfile(
        userCredential.user,
        {
          displayName:
            name,
        },
      );

      await createUserProfile({
        uid:
          userCredential.user.uid,

        displayName:
          name,

        email,

        photoURL: "",
      });

      return userCredential;
    };

  // LOGIN

  const login =
    (
      email,
      password,
    ) => {

      return signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
    };

  // GOOGLE LOGIN

  const googleLogin =
    async () => {

      const result =
        await signInWithPopup(
          auth,
          googleProvider,
        );

      await createUserProfile({
        uid:
          result.user.uid,

        displayName:
          result.user.displayName,

        email:
          result.user.email,

        photoURL:
          result.user.photoURL,
      });

      return result;
    };

  // LOGOUT

  const logout =
    () => {

      return signOut(
        auth,
      );
    };

  // SESSION

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (
          currentUser,
        ) => {

          setUser(
            currentUser,
          );

          setLoading(
            false,
          );
        },
      );

    return () =>
      unsubscribe();

  }, []);

  const value = {
    user,

    signup,

    login,

    googleLogin,

    logout,
  };

  return (
    <AuthContext.Provider
      value={value}
    >

      {!loading &&
        children}

    </AuthContext.Provider>
  );
};

export default AuthProvider;

