import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/my-forms");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-green-600 to-white-900">
      <div className="bg-white shadow-2xl  p-8 w-full max-w-md">
        <div className="flex flex-col items-center mb-6">
          <img src="/echoforms.png" alt="Company Logo" className="w-36  mb-5" />
          <h2 className="text-2xl font-bold text-gray-800">Create Your Account</h2>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="email"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div>
            <input
              type={showPass ? 'text' : 'password'}
              className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="text-sm text-blue-600 mt-1 underline"
            >
              {showPass ? 'Hide Password' : 'Show Password'}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded transition"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
