import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth, db, storage } from "./firebase";
import { doc, setDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

interface UserData {
  email: string | null;
  name: string;
  userType: string;
  createdAt: Date;
  imageUrl?: string;
  specialty?: string;
  clinicAddress?: string;
  description?: string;
}

const SignUp = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userType, setUserType] = useState("patient");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [clinicAddress, setClinicAddress] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const saveUserToFirestore = async (userId: string, userData: UserData) => {
    await setDoc(doc(db, "users", userId), userData);
    navigate("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userData: UserData = {
        email,
        name,
        userType,
        createdAt: new Date(),
      };

      if (userType === "doctor") {
        userData.specialty = specialty;
        userData.clinicAddress = clinicAddress;
        userData.description = description;

        if (image) {
          const imageRef = ref(storage, `doctors/${user.uid}/${image.name}`);
          await uploadBytes(imageRef, image);
          const imageUrl = await getDownloadURL(imageRef);
          userData.imageUrl = imageUrl;
        }
      }

      await saveUserToFirestore(user.uid, userData);

      // Reset form
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      setName("");
      setSpecialty("");
      setClinicAddress("");
      setDescription("");
      setImage(null);

      alert("Successfully signed up!");
    } catch (error: any) {
      setError(error.message);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userData: UserData = {
        email: user.email,
        name: user.displayName || "",
        userType,
        createdAt: new Date(),
        imageUrl: user.photoURL || "",
      };

      if (userType === "doctor") {
        userData.specialty = "Not specified";
        userData.clinicAddress = "Not specified";
        userData.description = "No description available.";
      }

      await saveUserToFirestore(user.uid, userData);
      alert("Successfully signed up with Google!");
      navigate("/");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="auth-page">
      {/* Illustration: shown beside the form on large screens */}
      <aside className="auth-showcase">
        <div className="auth-showcase__inner">
          <img
            src="/_0039.svg"
            alt="MedPlus sign up illustration"
            className="auth-showcase__img"
          />
          <h3>Welcome to MedPlus</h3>
          <p>
            Your trusted healthcare companion. Connect with top professionals and manage your
            health journey.
          </p>
        </div>
      </aside>

      {/* Form */}
      <section className="auth-panel" aria-labelledby="signup-title">
        <div className="auth-card auth-card--wide">
          <h2 id="signup-title">Create Your Account</h2>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="signup-user-type" className="form-label">
                User Type
              </label>
              <select
                id="signup-user-type"
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="form-select"
              >
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
              </select>
            </div>

            <div className="row g-3">
              <div className="col-12 col-sm-6">
                <label htmlFor="signup-name" className="form-label">
                  Name
                </label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control"
                  required
                />
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="signup-email" className="form-label">
                  Email
                </label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-control"
                  required
                />
              </div>

              {userType === "doctor" && (
                <>
                  <div className="col-12 col-sm-6">
                    <label htmlFor="signup-specialty" className="form-label">
                      Specialty
                    </label>
                    <input
                      id="signup-specialty"
                      type="text"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="col-12 col-sm-6">
                    <label htmlFor="signup-clinic" className="form-label">
                      Clinic Address
                    </label>
                    <input
                      id="signup-clinic"
                      type="text"
                      autoComplete="street-address"
                      value={clinicAddress}
                      onChange={(e) => setClinicAddress(e.target.value)}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="signup-description" className="form-label">
                      Description
                    </label>
                    <textarea
                      id="signup-description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="form-control"
                      rows={3}
                      required
                    />
                  </div>

                  <div className="col-12">
                    <label htmlFor="signup-image" className="form-label">
                      Profile Image
                    </label>
                    <input
                      id="signup-image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="form-control"
                    />
                  </div>
                </>
              )}

              <div className="col-12 col-sm-6">
                <label htmlFor="signup-password" className="form-label">
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control"
                  required
                />
              </div>

              <div className="col-12 col-sm-6">
                <label htmlFor="signup-confirm-password" className="form-label">
                  Confirm Password
                </label>
                <input
                  id="signup-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-100 mt-4 mb-3">
              Sign Up
            </button>

            <div className="auth-divider">or</div>

            <button
              type="button"
              onClick={handleGoogleSignUp}
              className="btn btn-google w-100"
            >
              Sign Up with Google
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
