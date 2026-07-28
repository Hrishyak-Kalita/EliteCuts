/**
 * src/lib/firestoreMapper.js
 *
 * Shared Firestore mapping helpers.
 * These functions keep all Firestore document mapping
 * consistent across the application.
 */

/**
 * Maps a single Firestore DocumentSnapshot.
 *
 * @param {import("firebase/firestore").DocumentSnapshot} doc
 * @returns {Object|null}
 */
export const mapDocument = (doc) => {
  if (!doc || !doc.exists()) {
    return null;
  }

  return {
    id: doc.id,
    ...doc.data(),
  };
};

/**
 * Maps a Firestore QuerySnapshot.
 *
 * @param {import("firebase/firestore").QuerySnapshot} snapshot
 * @returns {Array<Object>}
 */
export const mapSnapshot = (snapshot) => {
  if (!snapshot) {
    return [];
  }

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

/**
 * Maps a Firestore DocumentChange array.
 * Useful for realtime listeners.
 *
 * @param {Array<import("firebase/firestore").DocumentChange>} changes
 * @returns {Array<Object>}
 */
export const mapChanges = (changes = []) => {
  return changes.map((change) => ({
    type: change.type,
    id: change.doc.id,
    ...change.doc.data(),
  }));
};