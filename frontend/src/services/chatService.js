import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { auth } from "../firebase";

export const sendMessage = async (chatId, text) => {
  await addDoc(collection(db, "chats", chatId, "messages"), {
    text,
    sender: auth.currentUser.email,
    createdAt: serverTimestamp(),
  });
};

export const getMessages = (chatId, setMessages) => {
  return onSnapshot(
    collection(db, "chats", chatId, "messages"),
    (snap) => {
      setMessages(snap.docs.map(d => d.data()));
    }
  );
};
