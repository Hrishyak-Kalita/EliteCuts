import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

import { auth } from "../services/firebase";

import { withAsyncOperation } from "../lib/withAsyncOperation";

const REPOSITORY = "AuthRepository";

const googleProvider =
  new GoogleAuthProvider();

/* -------------------------------------------------------------------------- */
/*                                   Signup                                   */
/* -------------------------------------------------------------------------- */

export const signup = (
  email,
  password,
) =>
  withAsyncOperation(
    `${REPOSITORY}:signup`,
    () =>
      createUserWithEmailAndPassword(
        auth,
        email,
        password,
      ),
  );

/* -------------------------------------------------------------------------- */
/*                                    Login                                   */
/* -------------------------------------------------------------------------- */

export const login = (
  email,
  password,
) =>
  withAsyncOperation(
    `${REPOSITORY}:login`,
    () =>
      signInWithEmailAndPassword(
        auth,
        email,
        password,
      ),
  );

/* -------------------------------------------------------------------------- */
/*                               Google Login                                 */
/* -------------------------------------------------------------------------- */

export const googleLogin =
  () =>
    withAsyncOperation(
      `${REPOSITORY}:googleLogin`,
      () =>
        signInWithPopup(
          auth,
          googleProvider,
        ),
    );

/* -------------------------------------------------------------------------- */
/*                                   Logout                                   */
/* -------------------------------------------------------------------------- */

export const logout = () =>
  withAsyncOperation(
    `${REPOSITORY}:logout`,
    () => signOut(auth),
  );

/* -------------------------------------------------------------------------- */
/*                              Update Profile                                */
/* -------------------------------------------------------------------------- */

export const updateUserProfile = (
  user,
  profile,
) =>
  withAsyncOperation(
    `${REPOSITORY}:updateProfile`,
    () =>
      updateProfile(
        user,
        profile,
      ),
  );

/* -------------------------------------------------------------------------- */
/*                            Auth State Listener                             */
/* -------------------------------------------------------------------------- */

export const subscribeToAuth =
  (
    callback,
    onError,
  ) =>
    onAuthStateChanged(
      auth,
      callback,
      onError,
    );