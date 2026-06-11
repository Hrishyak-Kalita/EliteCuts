import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { db } from "./firebase";

// SAVE USER PROFILE

export const saveUserProfile = async (
  uid,
  profileData
) => {
  await setDoc(
    doc(db, "users", uid),

    profileData,

    { merge: true }
  );
};

// GET USER PROFILE

export const getUserProfile = async (
  uid
) => {
  const docRef = doc(
    db,
    "users",
    uid
  );

  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data();
  }

  return null;
};