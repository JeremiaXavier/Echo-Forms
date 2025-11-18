import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth"; // ✅ correct import
import { auth } from "../../firebase";

const provider = new GoogleAuthProvider();

export default function LoginModal({ isOpen, onClose }) {
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, provider); // ✅ must pass both auth and provider
      onClose(); // Hide modal on success
    } catch (err) {
      console.error("Login failed:", err);
      alert("Failed to sign in. Try again.");
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => {}}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0 scale-95"
          enterTo="opacity-100 scale-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-4"
          >
            <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-2xl bg-white p-8 text-center shadow-xl transition-all">
              <Dialog.Title className="text-2xl font-bold text-gray-800 mb-2">
                Sign in to continue
              </Dialog.Title>
              <p className="text-gray-500 mb-6 text-sm">
                Access this form by logging in with your Google account.
              </p>

              <button
                onClick={handleGoogleLogin}
                className="flex items-center justify-center gap-3 w-full px-6 py-3 bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition hover:bg-gray-50"
              >
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                  alt="Google Icon"
                  className="w-6 h-6"
                />

                <span className="font-medium text-gray-700">
                  Sign in with Google
                </span>
              </button>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
