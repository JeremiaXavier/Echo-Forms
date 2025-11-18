import { useState, useEffect } from "react";
import { nanoid } from "nanoid";

import { auth } from "../../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { useNavigate, useSearchParams } from "react-router-dom";
import useAppStore from "../../store/formstore";
import ModernLoader from "../ui/ModernLoader";
import toast from "react-hot-toast";
export default function CreateForm() {
  const [title, setTitle] = useState("Untitled form");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState([
    { id: nanoid(), label: "", type: "short", options: [] },
  ]);
  const [loading, setLoading] = useState(false);

  const [user] = useAuthState(auth);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const formId = searchParams.get("id");

  const { addForm, updateForm, setUser } = useAppStore();

  // ✅ Set the user into the global store once
  useEffect(() => {
    if (user) setUser(user);
  }, [user, setUser]);

 
  useEffect(() => {
    if (!formId || !user) return;

    const form = useAppStore.getState().getFormById(formId);
    if (!form) return;

    if (form.createdBy !== user.uid) {
      navigate("/");
      return;
    }

    setTitle(form.title || "Untitled form");
    setDescription(form.description || "");
    setQuestions(form.questions || []);
  }, [formId, user, navigate]);
  const handleAddQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      { id: nanoid(), label: "", type: "short", options: [] },
    ]);
  };

  const handleFieldChange = (id, key, value) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? { ...q, [key]: value } : q))
    );
  };

  const handleRemove = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };


const handleSubmit = async () => {
  

  // Validation
  if (!title.trim()) return toast.error("Please give your form a title.");
  if (!questions.length) return toast.error("Your form needs at least one question.");
  if (questions.some((q) => !q.label.trim()))
    return toast.error("All questions must have a label.");
  if (
    questions.some(
      (q) =>
        (q.type === "radio" || q.type === "checkbox") &&
        (q.options.length === 0 || q.options.some((opt) => !opt.trim()))
    )
  ) {
    return toast.error("Multiple choice/checkbox questions need at least one valid option.");
  }

  setLoading(true);
  

  try {
    if (formId) {
      // Edit existing form using zustand
      await updateForm(formId, {
        title,
        description,
        questions,
        updatedAt: new Date(),
      });
    } else {
      // Create new form using zustand
      await addForm({
        title,
        description,
        questions,
      });
    }


    // Reset if it's a new form
    if (!formId) {
      setTitle("Untitled form");
      setDescription("");
      setQuestions([{ id: nanoid(), label: "", type: "short", options: [] }]);
    }
    toast.success("Form created successfully")
    
     
      
      navigate("/");
   
  } catch (err) {
    
    toast.error("Error occured try again");
  } finally {
    setLoading(false);
  }
};

if(loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
{/* Replaced <p> with ModernLoader */}
<ModernLoader text="Loading form" size="lg" color="green" />
</div>
  return (
    <div className="min-h-screen bg-transparent font-sans antialiased">
      {/* Header Section */}
      <div className="bg-green-600 px-6 py-8 shadow-sm border-b border-gray-200">
        <div className="max-w-3xl mx-auto">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-3xl font-bold text-gray-50 w-full placeholder-gray-400 focus:outline-none border-b-2 border-transparent focus:border-purple-600 pb-1 transition-colors duration-200"
            placeholder="Untitled Form"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full mt-3 resize-none text-white placeholder-gray-50 focus:outline-none border-b-2 border-transparent focus:border-purple-600 pb-1 transition-colors duration-200"
            rows={2}
            placeholder="Form description"
          />
        </div>
      </div>

      {/* Questions Section */}
      <div className="max-w-3xl mx-auto mt-6 space-y-4 pb-20">
        {questions.map((q, idx) => (
          <div
            key={q.id}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-200 relative"
          >
            {/* Question Header & Remove Button */}
            <div className="flex justify-between items-center mb-4 border-b pb-3 border-gray-100">
              <div className="text-sm text-gray-500 font-medium">
                Question {idx + 1}
              </div>
              {questions.length > 1 && (
                <button
                  onClick={() => handleRemove(q.id)}
                  className="text-red-500 text-sm hover:text-red-700 transition-colors duration-200 focus:outline-none"
                  aria-label={`Remove Question ${idx + 1}`}
                >
                  Remove
                </button>
              )}
            </div>

            {/* Question Label Input */}
            <input
              className="w-full p-2 text-lg border-b-2 border-gray-200 focus:outline-none focus:border-purple-600 font-medium mb-4 placeholder-gray-400 transition-colors duration-200"
              placeholder="Untitled Question"
              value={q.label}
              onChange={(e) =>
                handleFieldChange(q.id, "label", e.target.value)
              }
              aria-label={`Question ${idx + 1} Label`}
            />

            {/* Type Selector Buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["short", "paragraph", "radio", "checkbox"].map((type) => (
                <button
                  key={type}
                  onClick={() => handleFieldChange(q.id, "type", type)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    q.type === type
                      ? "border border-green-700 text-green-600 shadow-sm"
                      : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                  aria-pressed={q.type === type}
                >
                  {type === "short" && "Short Answer"}
                  {type === "paragraph" && "Paragraph"}
                  {type === "radio" && "Multiple Choice"}
                  {type === "checkbox" && "Checkboxes"}
                </button>
              ))}
            </div>

            {/* Option Inputs (for editing) & Live Preview */}
            <div className="space-y-4">
              {/* Option Inputs for Radio/Checkbox */}
              {(q.type === "radio" || q.type === "checkbox") && (
                <div className="space-y-2 mb-4">
                  {(q.options || []).map((opt, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-gray-400">
                        {q.type === "radio" ? (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM10 12a2 2 0 110-4 2 2 0 010 4z"/></svg>
                        ) : (
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        )}
                      </span>
                      <input
                        type="text"
                        className="border-b border-gray-300 focus:outline-none focus:border-purple-500 w-full text-sm py-1 placeholder-gray-400 transition-colors duration-200"
                        placeholder={`Option ${i + 1}`}
                        value={opt}
                        onChange={(e) => {
                          const newOptions = [...q.options];
                          newOptions[i] = e.target.value;
                          handleFieldChange(q.id, "options", newOptions);
                        }}
                        aria-label={`Question ${idx + 1} Option ${i + 1}`}
                      />
                      <button
                        onClick={() => {
                          const newOptions = q.options.filter((_, j) => j !== i);
                          handleFieldChange(q.id, "options", newOptions);
                        }}
                        className="text-red-500 text-sm hover:text-red-700 focus:outline-none transition-colors duration-200"
                        aria-label={`Remove Option ${i + 1}`}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      handleFieldChange(q.id, "options", [...(q.options || []), ""])
                    }
                    className="mt-2 text-purple-600 text-sm font-medium hover:underline focus:outline-none"
                    aria-label={`Add option to Question ${idx + 1}`}
                  >
                    + Add Option
                  </button>
                </div>
              )}

              {/* Live Preview Section */}
              <div className="pt-4 mt-4 border-t border-gray-100">
                <p className="text-sm font-semibold text-gray-700 mb-2">Live Preview:</p>
                {q.type === "short" && (
                  <input
                    type="text"
                    className="w-full border border-gray-300 px-3 py-2 rounded text-sm text-gray-500 bg-gray-50 cursor-not-allowed"
                    placeholder="Short answer text"
                    disabled
                  />
                )}

                {q.type === "paragraph" && (
                  <textarea
                    className="w-full border border-gray-300 px-3 py-2 rounded text-sm text-gray-500 bg-gray-50 resize-none cursor-not-allowed"
                    placeholder="Paragraph text"
                    rows={3}
                    disabled
                  />
                )}

                {(q.type === "radio" || q.type === "checkbox") && (
                  <div className="space-y-2">
                    {(q.options || []).map((opt, i) => (
                      <label key={i} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type={q.type}
                          disabled
                          className="w-4 h-4 text-purple-600 border-gray-300 focus:ring-purple-500"
                        />
                        <span className="text-gray-700 text-sm">{opt || `Option ${i + 1}`}</span>
                      </label>
                    ))}
                    {q.options.length === 0 && (
                      <p className="text-sm text-gray-500 italic">Add options above to see preview.</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Action Buttons (Add Question & Submit) */}
        <div className="text-center space-x-4 mt-8 flex flex-col sm:flex-row justify-center items-center">
          <button
            onClick={handleAddQuestion}
            className="bg-purple-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-purple-700 transition-all duration-200 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 mb-4 sm:mb-0"
            aria-label="Add New Question"
          >
            + Add Question
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            } text-white px-8 py-3 rounded-full shadow-lg transition-all duration-200 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50`}
            aria-label={loading ? "Submitting form..." : "Submit Form"}
          >
            {loading ? <div className="text-center mt-16">
            <ModernLoader text="Loading forms" size="sm" color="green" />
          </div> : "Submit Form"}
          </button>
        </div>

        
      </div>
    </div>
  );
}