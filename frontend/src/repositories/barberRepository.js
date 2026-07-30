import {
  usersCollection,
} from "../lib/firebaseRefs";

import {
  createQuery,
  filters,
} from "../lib/queryBuilder";

import * as repository from "./baseRepository";

/**
 * =====================================================
 * Barber Repository
 * =====================================================
 *
 * Firestore persistence layer.
 *
 * No business logic.
 */

/* -------------------------------------------------------------------------- */
/*                              Query Builders                                */
/* -------------------------------------------------------------------------- */

const availableBarbersQuery = () =>
  createQuery(
    usersCollection,
    filters.equals("role", "barber"),
  );

const barberByUidQuery = (uid) =>
  createQuery(
    usersCollection,
    filters.equals("uid", uid),
  );

const barberByNameQuery = (name) =>
  createQuery(
    usersCollection,
    filters.equals("name", name),
  );

/* -------------------------------------------------------------------------- */
/*                                  Queries                                   */
/* -------------------------------------------------------------------------- */

export const getAvailableBarbers = () =>
  repository.find(
    availableBarbersQuery(),
  );

export const getBarberByUid = (uid) =>
  repository.find(
    barberByUidQuery(uid),
  );

export const getBarberByName = (name) =>
  repository.find(
    barberByNameQuery(name),
  );

export const countAvailableBarbers = () =>
  repository.count(
    availableBarbersQuery(),
  );

/* -------------------------------------------------------------------------- */
/*                                Realtime                                    */
/* -------------------------------------------------------------------------- */

export const subscribeAvailableBarbers = (
  callback,
  onError,
) =>
  repository.subscribe(
    availableBarbersQuery(),
    callback,
    onError,
  );