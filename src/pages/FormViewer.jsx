import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../firebase";
import useAppStore from "../store/formstore";
import ConfirmModal from "../components/ui/ConfirmProvider";
import toast from "react-hot-toast";
import ModernLoader from "../components/ui/ModernLoader";

export default function FormViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user] = useAuthState(auth);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const {
    setUser,
    getFormById,
    deleteForm,
    fetchForms,
    removeCollaborator,
    addCollaborator,
  } = useAppStore();

  useEffect(() => {
    if (user) setUser(user);
  }, [user]);

  useEffect(() => {
    const loadForm = async () => {
      if (!id) return;
      let formData = getFormById(id);
      if (!formData) {
        await fetchForms();
        formData = getFormById(id);
      }
      if (formData) {
        setForm(formData);
      } else {
        toast.error("Form not found");
        navigate("/");
      }
      setLoading(false);
    };
    loadForm();
  }, [id]);

  const confirmDelete = () => setShowConfirm(true);

  const handleDelete = async () => {
    try {
      await deleteForm(id);
      toast.success("Form deleted successfully");
      navigate("/");
    } catch (err) {
      toast.error("Failed to delete form");
    }
  };
  const handleRemoveCollaborator = async (email) => {
    const confirm = window.confirm(`Remove collaborator: ${email}?`);
    if (!confirm) return;

    setIsUpdating(true);
    try {
      await removeCollaborator(id, email);
      toast.success("Collaborator removed");
      setForm(useAppStore.getState().getFormById(id)); // update local state
    } catch (err) {
      toast.error("Failed to remove collaborator");
      console.error(err);
    }
    setIsUpdating(false);
  };

  const handleAddCollaborator = async () => {
    const email = emailInput.trim().toLowerCase();
    if (!email || !email.includes("@"))
      return toast.error("Enter a valid email");

    if (form.collaborators?.[email])
      return toast.error("Collaborator already exists");

    setIsUpdating(true);
    try {
      await addCollaborator(id, email); // ✅ Call zustand function
      toast.success("Collaborator added");
      setEmailInput("");

      // No need to fetch again, form state is updated locally
      setForm(useAppStore.getState().getFormById(id));
    } catch (err) {
      toast.error("Failed to add collaborator");
      console.error(err);
    }
    setIsUpdating(false);
  };
  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ModernLoader text="Loading form" size="lg" color="green" />
      </div>
    );

  if (!form) return null;

  const isOwner = user?.uid === form?.createdBy;
  const isCollaborator =
    Array.isArray(form?.collaborators) &&
    form.collaborators.includes(user?.email);

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      {isOwner && (
        <div className="my-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Collaborators
          </h2>

          <div className="space-y-2 mb-4">
            {Array.isArray(form.collaborators) &&
            form.collaborators.length > 0 ? (
              form.collaborators.map((email, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-sm text-gray-700 bg-gray-50 border px-3 py-2 rounded"
                >
                  <span>👤 {email}</span>
                  <button
                    onClick={() => handleRemoveCollaborator(email)}
                    className="text-red-500 hover:text-red-600 text-xs"
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-400 italic">
                No collaborators added yet.
              </p>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="border p-2 rounded w-full"
            />
            <button
              onClick={handleAddCollaborator}
              disabled={isUpdating}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              {isUpdating ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      )}
      {(isCollaborator || isOwner) && (
        <>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-3">
            <div>
              <h1 className="text-2xl font-bold mb-1 break-words">
                {form.title || "Untitled Form"}
              </h1>
              <p className="text-gray-500">
                {form.description || "No description."}
              </p>
            </div>

            <div className="flex gap-4 items-center">
              {isOwner && (
                <>
                  <button
                    onClick={() => navigate(`/create-form?id=${id}`)}
                    title="Edit"
                    className="hover:scale-110 transition"
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1250/1250615.png"
                      alt="Edit"
                      className="w-6 h-6"
                    />
                  </button>

                  <button
                    onClick={confirmDelete}
                    title="Delete"
                    className="hover:scale-110 transition"
                  >
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1214/1214428.png"
                      alt="Delete"
                      className="w-6 h-6"
                    />
                  </button>
                </>
              )}

              <button
                onClick={() => navigate(`/form/${id}/submissions`)}
                title="View Submissions"
                className="flex items-center gap-2 px-3 py-2 border border-blue-500 rounded-full hover:bg-blue-50 transition shadow-sm"
              >
                <img
                  src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
                  alt="Submissions"
                  className="w-5 h-5"
                />
                <span className="text-blue-600 font-medium text-sm">
                  Submissions
                </span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {form.questions?.map((q, index) => (
              <div
                key={index}
                className="bg-white p-4 rounded-lg shadow-sm border"
              >
                <label className="block mb-2 font-medium text-gray-800">
                  {index + 1}. {q.label || q.question}
                </label>

                {q.type === "short" && (
                  <input
                    type="text"
                    className="border p-2 w-full bg-gray-100 text-gray-500 rounded"
                    placeholder="Short answer"
                    disabled
                  />
                )}

                {q.type === "paragraph" && (
                  <textarea
                    className="border p-2 w-full bg-gray-100 text-gray-500 rounded"
                    rows="3"
                    placeholder="Paragraph answer"
                    disabled
                  />
                )}

                {(q.type === "multiple" || q.type === "radio") && (
                  <div className="space-y-2">
                    {q.options?.map((opt, i) => (
                      <label
                        key={i}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <input type="radio" disabled className="w-4 h-4" />
                        {opt}
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "checkbox" && (
                  <div className="space-y-2">
                    {q.options?.map((opt, i) => (
                      <label
                        key={i}
                        className="flex items-center gap-2 text-gray-700"
                      >
                        <input type="checkbox" disabled className="w-4 h-4" />
                        {opt}
                      </label>
                    ))}
                  </div>
                )}

                {q.type === "dropdown" && (
                  <select
                    disabled
                    className="border p-2 w-full bg-gray-100 text-gray-500 rounded"
                  >
                    <option value="">-- Select --</option>
                    {q.options?.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Form"
        description="This action is irreversible. Are you sure you want to delete this form?"
      />
    </div>
  );
}
