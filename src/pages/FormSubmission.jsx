import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, collection, addDoc, Timestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import ModernLoader from "../components/ui/ModernLoader";
import { useAuthState } from "react-firebase-hooks/auth";
import LoginModal from "../components/auth/LoginModal";
import toast from "react-hot-toast";

export default function SubmitForm() {
  const { formId } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [user] = useAuthState(auth);
  const [showLogin, setShowLogin] = useState(false);
  useEffect(() => {
    if (!user) setShowLogin(true);
    else setShowLogin(false);
  }, [user]);

  useEffect(() => {
    const fetchForm = async () => {
      try {
        const formRef = doc(db, "echoforms", formId); // Assuming 'echoforms' is your collection
        const snapshot = await getDoc(formRef);
        if (snapshot.exists()) {
          setForm(snapshot.data());
        } else {
          toast.error("Sorry, this form could not be found.");
        }
      } catch (err) {
                console.error("Error fetching form:", err);
         toast.error("Error fetching form");
      }
    };
    if(user){fetchForm();}
    
  }, [formId,user]);

  const handleChange = (qid, value) => {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  };

  const handleSubmit = async () => {
    if (!user) return setShowLogin(true); // Block unauthenticated submission

    setLoading(true);
    try {
      const submissionsRef = collection(db, "echoforms", formId, "submissions");
      await addDoc(submissionsRef, {
        submittedAt: Timestamp.now(),
        answers,
        userId: user.uid,
        useremail:user.email,
        username:user.displayName // Optional: track who submitted
      });
      toast.success("Form submitted successfully");
      setSubmitted(true);
    } catch (err) {
      toast.error("Submission Failed! Try again");
    } finally {
      setLoading(false);
    }
  };

  // --- UI RENDER LOGIC ---
  if (showLogin) {
    return (
      <>
        <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} />
        <div className="min-h-screen bg-gray-100 flex items-center justify-center text-gray-600 text-lg">
          Please login to continue...
        </div>
      </>
    );
  }
  

  if (!form)
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ModernLoader text="Loading form" size="lg" color="green" />
      </div>
    );

  if (submitted)
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
        <div className="bg-white shadow-xl rounded-xl p-8 sm:p-12 text-center max-w-xl border border-green-200">
          <svg
            className="w-24 h-24 text-green-500 mx-auto mb-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <h2 className="text-3xl font-bold text-green-700 mb-4">
            Submission Successful!
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            Thank you for taking the time to complete this form. Your response
            has been recorded.
          </p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
     

      {/* Navigation Bar - Clean and Simple */}
      <nav className="bg-white border-b border-gray-200 shadow-sm py-4 px-6 flex justify-between items-center sticky top-0 z-10">
        <a href="/" className="flex items-center space-x-2">
          {/* Using the logo as the main branding element */}
          <img
            src="/echoforms.png"
            alt="EchoForms Logo"
            className="h-10 w-auto object-contain"
          />
        </a>
      </nav>
      <fieldset disabled={showLogin}>
        {/* Main Form Container - Google Forms-like Card */}
        <div className="max-w-3xl mx-auto bg-white shadow-xl rounded-xl my-8 p-8 sm:p-10 border border-gray-100">
          {/* Form Title */}
          <h1 className="text-4xl font-extrabold text-gray-800 mb-2 leading-tight">
            {form.title}
          </h1>
          {/* Form Description */}
          {form.description && (
            <>
              <p className="text-gray-600 mb-6 text-base leading-relaxed">
                {form.description}
              </p>
              <hr className="border-gray-200 mb-8" />{" "}
              {/* Subtle separator line */}
            </>
          )}

          {/* Questions Section - Each Question as a Sub-Card */}
          <form className="space-y-6">
            {" "}
            {/* Adjusted spacing between question cards */}
            {form.questions.map((q, idx) => (
              <div
                key={q.id}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-100"
              >
                <label className="block text-lg font-semibold text-gray-800 mb-3">
                  {idx + 1}. {q.label}
                </label>

                {q.type === "short" && (
                  <input
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-700 placeholder-gray-400"
                    onChange={(e) => handleChange(q.id, e.target.value)}
                    placeholder="Your short answer"
                  />
                )}

                {q.type === "paragraph" && (
                  <textarea
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 transition-all duration-200 text-gray-700 placeholder-gray-400"
                    rows={5} // Increased rows for more space
                    onChange={(e) => handleChange(q.id, e.target.value)}
                    placeholder="Your detailed answer"
                  />
                )}

                {(q.type === "radio" || q.type === "checkbox") && (
                  <div className="mt-3 space-y-3">
                    {q.options.map((opt, i) => (
                      <label
                        key={i}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-green-50 cursor-pointer transition-colors duration-150"
                      >
                        <input
                          type={q.type}
                          name={q.id} // Name attribute crucial for radio buttons
                          value={opt}
                          onChange={(e) => {
                            if (q.type === "radio") {
                              handleChange(q.id, e.target.value);
                            } else {
                              const current = answers[q.id] || [];
                              const updated = current.includes(opt)
                                ? current.filter((o) => o !== opt)
                                : [...current, opt];
                              handleChange(q.id, updated);
                            }
                          }}
                          checked={
                            q.type === "radio"
                              ? answers[q.id] === opt
                              : answers[q.id]?.includes(opt)
                          }
                          className="accent-green-600 w-5 h-5 focus:ring-green-500" // Green accent
                        />
                        <span className="text-gray-800 text-base select-none">
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {/* Submit Button */}
            <div className="pt-6 text-center">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className={`w-full sm:w-64 px-8 py-3 text-white font-bold rounded-lg shadow-lg transition duration-200 transform ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 hover:-translate-y-0.5 active:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50" // Green button
                }`}
              >
                {loading ? "Submitting response..." : "Submit Form"}
              </button>
            </div>
          </form>
        </div>
      </fieldset>

      {/* Footer - Clean and Professional */}
      <footer className="bg-white border-t border-gray-200 text-gray-600 py-6 mt-16">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2">
            <a
              href="https://jeremiaxavier.web.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <img
                src="/logo.png"
                alt="EchoForms Logo"
                className="h-3 w-auto object-contain"
              />
              <span>
                <img
                  src="/echoforms.png"
                  alt="EchoForms Logo"
                  className="h-6 w-auto object-contain"
                />
              </span>
            </a>
          </div>

          <p className="text-xs mt-4 md:mt-0 text-center">
            &copy; {new Date().getFullYear()} EchoForms. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
