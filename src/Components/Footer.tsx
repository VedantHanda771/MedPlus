import { useState, type FC, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Mail, MapPin, Phone, Plus } from "lucide-react";

const Footer: FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if (!email.trim()) {
      alert("Please enter your email.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error submitting your email. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="mp-footer">
      <div className="mp-container">
        <div className="mp-footer__top">
          {/* Newsletter */}
          <div className="mp-footer__newsletter">
            <span className="mp-footer__eyebrow">Stay in the loop</span>
            <h2>Subscribe to our newsletter for the latest MedPlus updates</h2>

            {submitted ? (
              <div className="mp-newsletter-success" role="status">
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>Thank you! Your submission has been received.</span>
              </div>
            ) : (
              <form className="mp-newsletter-form" onSubmit={handleSubmit}>
                <label className="visually-hidden" htmlFor="newsletter-email">
                  Email address
                </label>
                <div className="mp-newsletter-field">
                  <Mail size={17} aria-hidden="true" />
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button type="submit" className="mp-newsletter-submit" disabled={loading}>
                  {loading ? "Submitting..." : "Submit"}
                </button>
              </form>
            )}
          </div>

          {/* Branding */}
          <div className="mp-footer__brand">
            <Link to="/" className="mp-footer__logo">
              <span className="brand-mark" aria-hidden="true">
                <Plus strokeWidth={3} />
              </span>
              <span>MedPlus</span>
            </Link>
            <p>
              Your trusted health companion. We help you find doctors, treatments, and the care
              you deserve.
            </p>
            <ul className="mp-footer__contact">
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href="mailto:medplus.support@gmail.com">medplus.support@gmail.com</a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href="tel:+11234567890">(123) 456-7890</a>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>123 MedPlus Ave, Health City</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Links */}
        <div className="mp-footer__links">
          <div>
            <h3>Main Pages</h3>
            <ul>
              <li>
                <Link to="/">Overview</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li>
                <Link to="/doctors">Doctors</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li>
                <a href="#">Terms of Use</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mp-footer__bottom">
          <p>&copy; {new Date().getFullYear()} MedPlus. All rights reserved.</p>
          <div>
            <a href="#">Licenses</a>
            <a href="#">Style Guide</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
