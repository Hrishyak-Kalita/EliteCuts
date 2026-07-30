import {
  orderBy,
  query,
  where,
  limit,
  startAfter,
} from "firebase/firestore";

/**
 * =====================================================
 * Generic Firestore Query Builder
 * =====================================================
 *
 * Compose reusable Firestore queries.
 */

export const createQuery = (
  collectionRef,
  ...constraints
) => query(collectionRef, ...constraints);

/**
 * =====================================================
 * Constraint Helpers
 * =====================================================
 */

export const filters = {
  equals: (field, value) =>
    where(field, "==", value),

  notEquals: (field, value) =>
    where(field, "!=", value),

  greaterThan: (field, value) =>
    where(field, ">", value),

  greaterThanOrEqual: (
    field,
    value,
  ) =>
    where(field, ">=", value),

  lessThan: (field, value) =>
    where(field, "<", value),

  lessThanOrEqual: (
    field,
    value,
  ) =>
    where(field, "<=", value),

  in: (field, values) =>
    where(field, "in", values),

  arrayContains: (
    field,
    value,
  ) =>
    where(
      field,
      "array-contains",
      value,
    ),

  arrayContainsAny: (
    field,
    values,
  ) =>
    where(
      field,
      "array-contains-any",
      values,
    ),
};

export const sort = {
  asc: (field) =>
    orderBy(field, "asc"),

  desc: (field) =>
    orderBy(field, "desc"),
};

export const paging = {
  limit,
  startAfter,
};