import { create } from "zustand";
import {
  collection,
  doc,
  getDocs,
  query,
  where,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp,
  writeBatch,
} from "firebase/firestore";
import { db } from "../firebase";

const useAppStore = create((set, get) => ({
  user: null,
  forms: [],
  submissions: {},

  // State helpers
  loading: false,
  error: null,
  hasFetchedForms: false,
  // === Auth ===
  setUser: (user) => set({ user }),
  resetStore: () =>
    set({
      user: null,
      forms: [],
      submissions: {},
      loading: false,
      error: null,
      hasFetchedForms:false,
    }),

  // === Loading/Error handlers ===
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // === Get a form by ID ===
  getFormById: (id) => {
    const { forms } = get();
    return forms.find((f) => f.id === id) || null;
  },
  addCollaborator: async (formId, email) => {
    const { forms } = get();
    const formIndex = forms.findIndex((f) => f.id === formId);
    if (formIndex === -1) throw new Error("Form not found");
  
    const form = forms[formIndex];
    const existing = Array.isArray(form.collaborators) ? form.collaborators : [];
  
    if (existing.includes(email)) throw new Error("Collaborator already exists");
  
    const updatedCollaborators = [...existing, email];
  
    const formRef = doc(db, "echoforms", formId);
    await updateDoc(formRef, { collaborators: updatedCollaborators });
  
    const updatedForms = [...forms];
    updatedForms[formIndex] = {
      ...form,
      collaborators: updatedCollaborators,
    };
    set({ forms: updatedForms });
  }
  ,
  
  // === Fetch all forms created by user ===
  fetchForms: async () => {
    const { user, hasFetchedForms } = get();
    if (!user || hasFetchedForms) return;
  
    set({ loading: true, error: null });
  
    try {
      const formsRef = collection(db, "echoforms");
  
      const createdByQuery = query(formsRef, where("createdBy", "==", user.uid));
      const collaboratorQuery = query(formsRef, where("collaborators", "array-contains", user.email));
  
      const [createdSnap, collabSnap] = await Promise.all([
        getDocs(createdByQuery),
        getDocs(collaboratorQuery),
      ]);
  
      const formMap = new Map();
  
      createdSnap.forEach(doc => {
        formMap.set(doc.id, {
          id: doc.id,
          ...doc.data(),
          createdAt: doc.data().createdAt?.toDate?.() || null,
        });
      });
  
      collabSnap.forEach(doc => {
        if (!formMap.has(doc.id)) {
          formMap.set(doc.id, {
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate?.() || null,
          });
        }
      });
  
      set({
        forms: Array.from(formMap.values()),
        hasFetchedForms: true,
      });
    } catch (err) {
      console.error("fetchForms error:", err);
      set({ error: "Failed to load forms." });
    } finally {
      set({ loading: false });
    }
  },
  
  removeCollaborator: async (formId, email) => {
    const { forms } = get();
    const formIndex = forms.findIndex((f) => f.id === formId);
    if (formIndex === -1) throw new Error("Form not found");
  
    const form = forms[formIndex];
    const existing = form.collaborators || [];
  
    const updatedCollaborators = existing.filter((e) => e !== email);
  
    const formRef = doc(db, "echoforms", formId);
    await updateDoc(formRef, { collaborators: updatedCollaborators });
  
    // Update Zustand store
    const updatedForms = [...forms];
    updatedForms[formIndex] = {
      ...form,
      collaborators: updatedCollaborators,
    };
    set({ forms: updatedForms });
  }
  ,
  
  // === Add new form ===
  addForm: async (formData) => {
    const { user } = get();
    if (!user) throw new Error("User not authenticated");

    set({ loading: true, error: null });
    try {
      const newForm = {
        ...formData,
        createdBy: user.uid,
        createdAt: Timestamp.now(),
      };
      const docRef = await addDoc(collection(db, "echoforms"), newForm);
      const addedForm = {
        id: docRef.id,
        ...newForm,
        createdAt: newForm.createdAt.toDate(),
      };
      set((state) => ({ forms: [...state.forms, addedForm] }));
      return docRef.id;
    } catch (err) {
      console.error("addForm error:", err);
      set({ error: "Failed to add form." });
      throw err;
    } finally {
      set({ loading: false });
    }
  },

  // === Update form ===
  updateForm: async (formId, updatedFields) => {
    const formRef = doc(db, "echoforms", formId);
    try {
      await updateDoc(formRef, updatedFields);
      set((state) => ({
        forms: state.forms.map((form) =>
          form.id === formId ? { ...form, ...updatedFields } : form
        ),
      }));
    } catch (err) {
      console.error("updateForm error:", err);
      set({ error: "Failed to update form." });
    }
  },

  deleteForm: async (formId) => {
    const formRef = doc(db, "echoforms", formId);
    const submissionsRef = collection(db, "echoforms", formId, "submissions");

    try {
      // Step 1: Delete all submissions in the subcollection
      const snapshot = await getDocs(submissionsRef);
      const batch = writeBatch(db);

      snapshot.forEach((submissionDoc) => {
        batch.delete(submissionDoc.ref);
      });

      await batch.commit(); // Perform the batch delete

      // Step 2: Delete the form document
      await deleteDoc(formRef);

      // Step 3: Update local state
      set((state) => ({
        forms: state.forms.filter((form) => form.id !== formId),
        submissions: Object.fromEntries(
          Object.entries(state.submissions).filter(([key]) => key !== formId)
        ),
      }));
    } catch (err) {
      console.error("deleteForm error:", err);
      set({ error: "Failed to delete form and its submissions." });
    }
  },

  // === Fetch submissions for a form ===
  fetchSubmissions: async (formId) => {
    const { submissions } = get();
  
    // If already fetched, skip fetching again
    if (submissions[formId]) return;
  
    set({ loading: true, error: null });
  
    try {
      const submissionsRef = collection(db, "echoforms", formId, "submissions");
      const snapshot = await getDocs(submissionsRef);
  
      const submissionList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        submittedAt: doc.data().submittedAt?.toDate?.() || null,
      }));
  
      set((state) => ({
        submissions: {
          ...state.submissions,
          [formId]: submissionList,
        },
      }));
    } catch (err) {
      console.error("fetchSubmissions error:", err);
      set({ error: "Failed to fetch submissions." });
    } finally {
      set({ loading: false });
    }
  }
  
}));

export default useAppStore;
