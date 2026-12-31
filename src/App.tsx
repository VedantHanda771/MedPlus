import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import { onAuthStateChanged } from "firebase/auth";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import NavBar from "./Components/navbar";
import Homepage from "./pages/homepage";
import Footer from "./Components/Footer";
import { auth } from "./Components/firebase";
import api from "./api";
import SignUp from "./Components/signup";
import Login from "./Components/login";
import Doctors from "./pages/Doctors";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setIsAdmin(false);

      if (currentUser) {
        try {
          // Force token refresh before asking the API whether this user is an admin.
          await currentUser.getIdToken(true);
          const response = await api.get("/admin/check");
          setIsAdmin(Boolean(response.data?.isAdmin));
        } catch (error) {
          console.error("Error checking admin status:", error);
          setIsAdmin(false);
        }
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="app-loader" role="status" aria-live="polite">
        <div className="app-loader__ring" aria-hidden="true" />
        <p className="app-loader__text">Loading MedPlus</p>
      </div>
    );
  }

  const navItems = [
    { label: "Overview", path: "/" },
    { label: "Doctors", path: "/doctors" },
    { label: "About", path: "/about" },
  ];

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <NavBar
        brandName={
          <>
            <span className="brand-mark" aria-hidden="true">
              <Plus strokeWidth={3} />
            </span>
            <span>MedPlus</span>
          </>
        }
        navItems={navItems}
        onSignup={() => navigate("/signup")}
      />

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route
            path="/about"
            element={
              <div className="mp-simple-page">
                <div className="mp-container">
                  <h1>About Page</h1>
                  <p>Learn more about MedPlus and the people behind your care.</p>
                </div>
              </div>
            }
          />
          <Route
            path="/contact"
            element={
              <div className="mp-simple-page">
                <div className="mp-container">
                  <h1>Contact Page</h1>
                  <p>We would love to hear from you. Reach out to the MedPlus team.</p>
                </div>
              </div>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/admin"
            element={isAdmin ? <AdminDashboard /> : <Navigate to="/login" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
