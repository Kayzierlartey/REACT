import { create } from "zustand";
import { db } from "../services/firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export const useContactStore = create((set) => ({
  contacts: [],

  // Add a new contact to Firebase and Zustand
  addContact: async (newContact) => {
    try {
      const docRef = await addDoc(collection(db, "contacts"), {
        ...newContact,
      });

      set((state) => ({
        contacts: [...state.contacts, { id: docRef.id, ...newContact }],
      }));
    } catch (error) {
      console.error("Firebase save error ❌", error);
    }
  },

  // Fetch all contacts from Firebase
  fetchContacts: async () => {
    try {
      const snapshot = await getDocs(collection(db, "contacts"));
      const contactsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      set({ contacts: contactsData });
    } catch (error) {
      console.error("Firebase fetch error ❌", error);
    }
  },
}));
