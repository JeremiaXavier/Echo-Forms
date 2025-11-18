import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./components/auth/Login";
import Signup from "./components/auth/signup";
import ProtectedRoute from "./routes/ProtectRoute";
import CreateForm from "./components/FormBuilder/CreateForm";
import FormViewer from "./pages/FormViewer";
import SubmitForm from "./pages/FormSubmission";
import ViewSubmissions from "./pages/ViewSubmissions";
import Layout from "./components/layout";
import { Toaster } from "react-hot-toast";
import Dashboard from "./components/Dashboard";
import LandingPage from "./pages/LandingPage";
// Pages / Components

// Protected route wrapper

function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forms/:formId" element={<SubmitForm />} />
        <Route element={<Layout />}>
          <Route
            path="/form/:formId/submissions"
            element={
              <ProtectedRoute>
                <ViewSubmissions />
              </ProtectedRoute>
            }
          />

          {/* Protected Routes */}
          <Route
            path="/my-forms"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-form"
            element={
              <ProtectedRoute>
                <CreateForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/form/:id"
            element={
              <ProtectedRoute>
                <FormViewer />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
