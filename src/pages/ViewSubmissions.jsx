import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import ModernLoader from "../components/ui/ModernLoader";
import toast from "react-hot-toast";
import useAppStore from "../store/formstore";

export default function ViewSubmissions() {
  const { formId } = useParams();
  const [user] = useAuthState(auth);
  const [form, setForm] = useState(null);
  const [openStates, setOpenStates] = useState([]); // <-- Track open/closed state
  const navigate = useNavigate();
  const {
    fetchSubmissions,
    getFormById,
    submissions: allSubmissions,
    loading,
    
  } = useAppStore();
  const submissions = allSubmissions[formId] || [];
  useEffect(() => {
    const load = async () => {
      if (!user || !formId) return;
  
      // Try to get form from Zustand store
      let currentForm = getFormById(formId);
  
      if (!currentForm) {
        // Fallback: load from Firestore and push into Zustand
        try {
          const formRef = doc(db, "echoforms", formId);
          const formSnap = await getDoc(formRef);
          if (!formSnap.exists()) {
            toast.error("Form not found");
            navigate(-1);
            return;
          }
  
          const formData = formSnap.data();
          currentForm = {
            id: formSnap.id,
            ...formData,
            createdAt: formData.createdAt || null,
          };
  
          // Push form into Zustand manually
          useAppStore.setState((state) => ({
            forms: [...state.forms, currentForm],
          }));
        } catch (err) {
          console.error("Failed to load form:", err);
          toast.error("Failed to load form.");
          return;
        }
      }
  
      // Access check
      if (
        currentForm.createdBy !== user.uid &&
        (!Array.isArray(currentForm.collaborators) ||
          !currentForm.collaborators.includes(user.email))
      ) {
        navigate(-1);
        return;
      }
  
      // Set local form state
      setForm(currentForm);
  
      // Fetch submissions
      await fetchSubmissions(formId);
      const loadedSubmissions = useAppStore.getState().submissions[formId] || [];
      setOpenStates(Array(loadedSubmissions.length).fill(false));
    };
  
    load();
  }, [user, formId]);
  

  const exportToCSV = () => {
    if (!form || submissions.length === 0) return;

    // Start with basic headers
    const headers = [
      "Submitted At",
      "User Name",
      "User Email",
      ...form.questions.map((q) => q.label),
    ];

    // Build rows
    const rows = submissions.map((sub) => {
      const submittedAt = sub.submittedAt?.toDate?.().toLocaleString() || "";
      const userName = sub.username || "";
      const userEmail = sub.useremail || "";

      const answers = form.questions.map((q) => {
        const answer = sub.answers[q.id];
        if (Array.isArray(answer)) return `"${answer.join(", ")}"`; // checkbox answers
        return `"${answer ?? ""}"`;
      });

      return [
        `"${submittedAt}"`,
        `"${userName}"`,
        `"${userEmail}"`,
        ...answers,
      ];
    });

    // Combine headers and rows into CSV content
    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");

    // Trigger download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${form.title || "form"}_submissions.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleOpen = (index) => {
    setOpenStates((prev) =>
      prev.map((state, i) => (i === index ? !state : state))
    );
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
       
        <ModernLoader text="Loading form" size="lg" color="green" />
      </div>
    );
  if (!form) return null;

  return (
    <div className="min-h-screen bg-transparent py-10 px-4 sm:px-8">
      <button
        onClick={exportToCSV}
        className="fixed right-6 top-1/2 transform -translate-y-1/2 border border-green-600 text-gray-900 px-4 py-2 rounded-full shadow-lg hover:bg-gray-200 transition z-50 flex items-center gap-2"
        title="Export to CSV"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/732/732220.png"
          alt="Excel Icon"
          className="w-5 h-5"
        />
        Export CSV
      </button>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-1">{form.title}</h1>
        <p className="text-gray-600 mb-6">{form.description}</p>

        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Responses ({submissions.length})
        </h2>

        {submissions.length === 0 ? (
          <p className="text-gray-500 italic">No responses submitted yet.</p>
        ) : (
          <div className="space-y-6">
            {submissions.map((sub, index) => (
              <div
                key={sub.id}
                className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden transition hover:shadow-lg"
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full flex justify-between items-center px-6 py-4 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <h3 className="text-lg font-medium text-gray-800">
                    Response #{index + 1}
                  </h3>
                  <div className="text-sm text-gray-500 text-right">
                    <p>{sub.useremail || "Anonymous"}</p>
                    <p>
                      {sub.submittedAt?.toDate?.().toLocaleString() ||
                        "Unknown"}
                    </p>
                  </div>
                </button>

                {openStates[index] && (
                  <div className="border-t px-6 py-5 bg-white space-y-4">
                    {form.questions.map((q, i) => (
                      <div key={q.id}>
                        <p className="text-sm font-semibold text-gray-700">
                          {i + 1}. {q.label}
                        </p>
                        <p className="text-sm text-gray-900">
                          {Array.isArray(sub.answers[q.id])
                            ? sub.answers[q.id].join(", ")
                            : sub.answers[q.id] || (
                                <span className="italic text-gray-400">
                                  No answer
                                </span>
                              )}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
