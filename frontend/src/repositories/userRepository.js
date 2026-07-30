import {
  usersCollection,
  userDoc,
} from "../lib/firebaseRefs";

import * as repository from "./baseRepository";

/**
 * =====================================================
 * User Repository
 * =====================================================
 *
 * Firestore persistence layer.
 *
 * Responsibilities:
 * ✔ CRUD
 * ✔ User queries
 * ✔ Realtime subscriptions
 *
 * No business logic.
 */

/* -------------------------------------------------------------------------- */
/*                                   CRUD                                     */
/* -------------------------------------------------------------------------- */

export const getUsers = () =>
  repository.findAll(usersCollection);

export const getUserById = (userId) =>
  repository.findById(
    userDoc(userId),
  );

/**
 * Creates user document using Firebase Auth UID
 *
 * users/{uid}
 */
export const createUser = (
  userId,
  userData,
) =>
  repository.createWithId(
    userDoc(userId),
    userData,
  );

export const updateUser = (
  userId,
  updates,
) =>
  repository.update(
    userDoc(userId),
    updates,
  );

export const deleteUser = (
  userId,
) =>
  repository.remove(
    userDoc(userId),
  );

/* -------------------------------------------------------------------------- */
/*                                Realtime                                    */
/* -------------------------------------------------------------------------- */

export const subscribeToUser = (
  userId,
  callback,
  onError,
) =>
  repository.subscribe(
    userDoc(userId),
    callback,
    onError,
  );

export const subscribeToUsers = (
  callback,
  onError,
) =>
  repository.subscribe(
    usersCollection,
    callback,
    onError,
  );