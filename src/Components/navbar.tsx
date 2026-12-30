import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { ChevronRight, Menu, UserRound, X } from "lucide-react";
import { db } from "./firebase";

interface NavbarProps {
  brandName: ReactNode;
  navItems: { label: string; path: string }[];
  onSignup: () => void;
}

function NavBar({ brandName, navItems, onSignup }: NavbarProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setIsLoggedIn(true);

        try {
          const docRef = doc(db, "users", user.uid);
          const docSnap = await getDoc(docRef);
          const userData = docSnap.data();

          if (userData && userData.name) {
            const namePrefix = userData.userType === "doctor" ? "Dr. " : "";
            setDisplayName(`${namePrefix}${userData.name}`);
          } else {
            setDisplayName(user.displayName || user.email);
          }
        } catch (err) {
          console.error("Error fetching user data:", err);
          setDisplayName(user.displayName || user.email);
        }
      } else {
        setIsLoggedIn(false);
        setDisplayName(null);
      }
    });

    return () => unsubscribe();
  }, [auth]);

  // Close the mobile menu on Escape or when the viewport grows to desktop size.
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 992px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleLogin = () => {
    closeMenu();
    navigate("/login");
  };

  const handleSignupClick = () => {
    closeMenu();
    onSignup();
  };

  const handleContact = () => {
    closeMenu();
    navigate("/contact");
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      closeMenu();
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const userIcon = <UserRound size={16} aria-hidden="true" />;

  return (
    <nav className="mp-navbar" aria-label="Primary navigation">
      <div className="mp-container mp-navbar__inner">
        <Link to="/" className="mp-navbar__brand" onClick={closeMenu} aria-label="MedPlus home">
          {brandName}
        </Link>

        <ul className="mp-navbar__links">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `mp-navbar__link${isActive ? " is-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="mp-navbar__actions">
          {!isLoggedIn ? (
            <>
              <button type="button" className="mp-nav-btn mp-nav-btn--ghost" onClick={handleLogin}>
                Login
              </button>
              <button
                type="button"
                className="mp-nav-btn mp-nav-btn--primary"
                onClick={handleSignupClick}
              >
                Sign Up
              </button>
            </>
          ) : (
            <>
              <span className="mp-navbar__user" title={displayName ?? undefined}>
                {userIcon}
                <span>{displayName}</span>
              </span>
              <button
                type="button"
                className="mp-nav-btn mp-nav-btn--ghost"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

          <button type="button" className="mp-contact-btn" onClick={handleContact}>
            <span className="mp-contact-btn__dot" aria-hidden="true" />
            Contact us
          </button>
        </div>

        <button
          type="button"
          className="mp-navbar__toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="mp-navbar__mobile">
          <ul className="mp-mobile-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `mp-mobile-link${isActive ? " is-active" : ""}`
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                  <ChevronRight size={18} aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className={`mp-mobile-actions${isLoggedIn ? " mp-mobile-actions--user" : ""}`}>
            {!isLoggedIn ? (
              <>
                <button
                  type="button"
                  className="mp-nav-btn mp-nav-btn--ghost"
                  onClick={handleLogin}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="mp-nav-btn mp-nav-btn--primary"
                  onClick={handleSignupClick}
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                <div className="mp-mobile-user">
                  <UserRound size={18} aria-hidden="true" />
                  <span>{displayName}</span>
                </div>
                <button
                  type="button"
                  className="mp-nav-btn mp-nav-btn--ghost"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            )}

            <button type="button" className="mp-contact-btn" onClick={handleContact}>
              <span className="mp-contact-btn__dot" aria-hidden="true" />
              Contact us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
