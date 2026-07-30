import * as authRepository from "../repositories/authRepository";
import * as userRepository from "../repositories/userRepository";

import { withAsyncOperation } from "../lib/withAsyncOperation";

const SERVICE = "AuthService";

/**
 * Default Firestore user profile.
 */
const createDefaultUserProfile = (
  firebaseUser,
) => ({
  uid: firebaseUser.uid,

  name:
    firebaseUser.displayName ??
    "",

  email:
    firebaseUser.email ??
    "",

  photoURL:
    firebaseUser.photoURL ??
    "",

  role: "user",

  approvalStatus:
    "approved",

  accountStatus:
    "active",

  availability: true,

  phone: "",

  gender: "",

  location: "",

  preferredBarber: "",

  specialization: "",

  experience: "",

  bio: "",

  skills: [],

  createdAt:
    new Date().toISOString(),

  updatedAt:
    new Date().toISOString(),
});

/* -------------------------------------------------------------------------- */
/*                                   Signup                                   */
/* -------------------------------------------------------------------------- */

export const signup = (
  name,
  email,
  password,
) =>
  withAsyncOperation(
    `${SERVICE}:signup`,
    async () => {

      console.log("STEP 1: Creating auth user");

      const credential =
        await authRepository.signup(
          email,
          password,
        );

      console.log("✅ Auth user created", credential.user.uid);

      console.log("STEP 2: Updating display name");

      await authRepository.updateUserProfile(
        credential.user,
        {
          displayName: name,
        },
      );

      console.log("✅ Display name updated");

      console.log("STEP 3: Checking Firestore profile");

      const existingUser =
        await userRepository.getUserById(
          credential.user.uid,
        );

      console.log("Existing user =", existingUser);

      if (!existingUser) {

        console.log("STEP 4: Creating Firestore profile");

        const profile =
          createDefaultUserProfile({
            ...credential.user,
            displayName: name,
          });

        await userRepository.createUser(
          credential.user.uid,
          profile,
        );

        console.log("✅ Firestore profile created");
      }

      console.log("STEP 5: Signup complete");

      return credential;
    },
  );

/* -------------------------------------------------------------------------- */
/*                                Google Login                                */
/* -------------------------------------------------------------------------- */

export const googleLogin =
  () =>
    withAsyncOperation(
      `${SERVICE}:googleLogin`,
      async () => {

        const result =
          await authRepository.googleLogin();

        const existingUser =
          await userRepository.getUserById(
            result.user.uid,
          );

        if (!existingUser) {

          const profile =
            createDefaultUserProfile(
              result.user,
            );

          await userRepository.createUser(
            result.user.uid,
            profile,
          );
        }

        return result;
      },
    );

/* -------------------------------------------------------------------------- */
/*                                    Login                                   */
/* -------------------------------------------------------------------------- */

export const login = (
  email,
  password,
) =>
  authRepository.login(
    email,
    password,
  );

/* -------------------------------------------------------------------------- */
/*                                   Logout                                   */
/* -------------------------------------------------------------------------- */

export const logout = () =>
  authRepository.logout();

/* -------------------------------------------------------------------------- */
/*                              Auth Listener                                 */
/* -------------------------------------------------------------------------- */

export const subscribeToAuth =
  (
    callback,
    onError,
  ) =>
    authRepository.subscribeToAuth(
      callback,
      onError,
    );