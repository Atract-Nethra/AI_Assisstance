import { db } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

export const createJob = async (jobData, hrUid) => {
  await addDoc(collection(db, "jobs"), {
    ...jobData,
    createdBy: hrUid,
    createdAt: serverTimestamp(),
  });
};

export const getJobsByHR = async (hrUid) => {
  const q = query(
    collection(db, "jobs"),
    where("createdBy", "==", hrUid)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
};
