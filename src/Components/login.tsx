import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "./firebase";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleResetPassword = async () => {
    if (!email) {
      setError("Please enter your email to reset password.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset email sent!");
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <div className="auth-page">
      {/* Illustration: shown beside the form on large screens */}
      <aside className="auth-showcase">
        <div className="auth-showcase__inner">
          <img
            src="/_0043.svg"
            alt="MedPlus healthcare illustration"
            className="auth-showcase__img"
          />
          <h3>Welcome Back</h3>
          <p>
            Access your MedPlus account. Stay connected with your healthcare journey.
          </p>
        </div>
      </aside>

      {/* Form */}
      <section className="auth-panel" aria-labelledby="login-title">
        <div className="auth-card">
          <h2 id="login-title">Login to Your Account</h2>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="login-email" className="form-label">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">
              Login
            </button>

            <div className="auth-divider">or</div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="btn btn-google w-100 mb-3"
            >
              Sign in with Google
            </button>

            <div className="text-center">
              <button
                type="button"
                className="btn btn-link p-0"
                onClick={handleResetPassword}
              >
                Forgot Password?
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Login;
