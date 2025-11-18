import Navbar from "./Navbar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { auth } from "../firebase";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import useAppStore from "../store/formstore";

export default function Layout() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const {resetStore}= useAppStore()
  const handleLogout = async () => {
    await signOut(auth);
    resetStore();
    navigate("/login");
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="flex-grow">
        <Outlet /> {/* This is critical for rendering nested routes */}
      </main>
      <Footer />
    </div>
  );
}
