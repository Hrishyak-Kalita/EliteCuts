/**
 * =====================================================
 * Firestore Converter
 * =====================================================
 *
 * Converts between:
 *
 * Firestore
 *        ⇄
 * JavaScript Models
 *
 * Keeps all serialization logic in one place.
 */

const isTimestamp = (value) =>
  value &&
  typeof value.toDate === "function";

const convertValue = (value) => {
  if (isTimestamp(value)) {
    return value.toDate();
  }

  if (Array.isArray(value)) {
    return value.map(convertValue);
  }

  if (
    value &&
    typeof value === "object"
  ) {
    return Object.fromEntries(
      Object.entries(value).map(
        ([key, val]) => [
          key,
          convertValue(val),
        ],
      ),
    );
  }

  return value;
};

/**
 * Firestore → JS
 */

export const fromFirestore = (
  snapshot,
) => ({
  id: snapshot.id,

  ...convertValue(
    snapshot.data(),
  ),
});

/**
 * JS → Firestore
 */

export const toFirestore = (
  model,
) => {
  const { id, ...data } = model;

  return data;
};

export default {
  fromFirestore,
  toFirestore,
};