import { db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";

export const getAllCandidates = async () => {
  const snapshot = await getDocs(collection(db, "candidates"));
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const searchCandidates = async ({ skill, status, location }) => {
  let q = collection(db, "candidates");

  if (skill) {
    q = query(q, where("skills", "array-contains", skill));
  }
  if (status) {
    q = query(q, where("status", "==", status));
  }
  if (location) {
    q = query(q, where("location", "==", location));
  }

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const updateCandidateStatus = async (uid, status) => {
  await updateDoc(doc(db, "candidates", uid), {
    status,
  });
};
