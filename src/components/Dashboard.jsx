import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import useAppStore from "../store/formstore";
import ModernLoader from "./ui/ModernLoader";

export default function Dashboard() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  // Zustand store
  const { forms, loading, fetchForms, hasFetchedForms } = useAppStore();

  useEffect(() => {
    if (user) {
      useAppStore.setState({ user }); // Set Zustand user
      if (!hasFetchedForms) {
        fetchForms(); // Only now call fetchForms
      }
    }
  }, [user]);
  
  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ModernLoader text="Loading form" size="lg" color="green" />
      </div>
    );

  const handleCreateForm = () => {
    navigate("/create-form");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-800">My Forms</h1>
        <button
          onClick={handleCreateForm}
          className="border border-green-700 hover:text-white hover:bg-green-700 text-green-700 px-6 py-2 rounded-lg shadow-sm transition"
        >
          + Create
        </button>
      </div>

      {forms.length === 0 ? (
        <p className="text-gray-500 text-center mt-16">
          You haven’t created any forms yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {forms.map((form) => (
            <div
              key={form.id}
              onClick={() => navigate(`/form/${form.id}`)}
              className="bg-white border rounded-xl p-5 shadow hover:shadow-md hover:-translate-y-1 transition cursor-pointer"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                {form.title || "Untitled Form"}
              </h3>
              <p className="text-sm text-gray-500">
                {form.questions?.length || 0} Question
                {form.questions?.length === 1 ? "" : "s"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
