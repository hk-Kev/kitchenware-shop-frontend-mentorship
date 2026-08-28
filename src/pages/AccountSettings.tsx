import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/AccountSettings.css";

export default function AccountSettings() {
  const navigate = useNavigate();
  const { user, token, logout, updateUser, isLoading } = useAuth();

  // form fields pre-filled from the saved user (name might be empty)
  const [name, setName] = useState(user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "");
  const [email, setEmail] = useState(user ? user.email || "" : "");

  const [showSuccess, setShowSuccess] = useState(false);

  // password form fields
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [passError, setPassError] = useState("");
  const [passSuccess, setPassSuccess] = useState(false);

  // set form fields once user loads
  useEffect(() => {
    if (user) {
      setName(`${user.firstName || ""} ${user.lastName || ""}`.trim());
      setEmail(user.email || "");
    }
  }, [user]);

  // kicking them out if not logged in
  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/signin");
    }
  }, [user, isLoading, navigate]);

  function handleSave() {
    if (user) {
      // In a real app we'd save to the backend here
      const nameParts = name.trim().split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "";
      const updatedUser = { ...user, firstName, lastName, email };
      updateUser(updatedUser);
      setShowSuccess(true);
    }
  }

  function handleLogout() {
    logout();
  }

  async function handlePasswordReset() {
    setPassError("");
    setPassSuccess(false);

    if (newPass !== confirmPass) {
      setPassError("New passwords do not match.");
      return;
    }

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const res = await fetch(`${apiUrl}/api/auth/change-password`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({ email: user.email, oldPassword: currentPass, newPassword: newPass }),
      });

      if (res.ok) {
        setPassSuccess(true);
        setCurrentPass("");
        setNewPass("");
        setConfirmPass("");
      } else {
        const errData = await res.json();
        if (errData.issues && errData.issues.length > 0) {
          setPassError(errData.issues[0].message);
        } else if (errData.error) {
          setPassError(errData.error);
        } else {
          setPassError("Something went wrong.");
        }
      }
    } catch (_err) {
      setPassError("Network error. Please try again.");
    }
  }

  // nothing to show while the effect above is redirecting them to sign in
  if (!user) {
    return null;
  }

  return (
    <main className="account-page">
      <div className="account-container">
        <h1 className="account-title">Account Settings</h1>

        {/* profile section, now an editable form pre-filled from local storage */}
        <section className="account-box">
          <h2 className="account-box-title">Profile</h2>
          <div className="account-fields">
            <div className="account-field">
              <label className="account-label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                type="text"
                className="account-input"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="account-field">
              <label className="account-label" htmlFor="email">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                className="account-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="account-field">
              <span className="account-label">Role</span>
              <span className="account-value">{user.role}</span>
            </div>
          </div>
          <div className="account-actions">
            <button type="button" className="account-button" onClick={handleSave}>
              Save Changes
            </button>
          </div>
          {/* subtle confirmation, only shows after a save */}
          {showSuccess && <p className="account-success">Profile saved!</p>}
        </section>

        {/* reset password section */}
        <section className="account-box">
          <h2 className="account-box-title">Reset Password</h2>
          <div className="account-fields">
            <div className="account-field">
              <label className="account-label" htmlFor="currentPass">
                Current Password
              </label>
              <input
                id="currentPass"
                type="password"
                className="account-input"
                value={currentPass}
                onChange={(e) => setCurrentPass(e.target.value)}
              />
            </div>
            <div className="account-field">
              <label className="account-label" htmlFor="newPass">
                New Password
              </label>
              <input 
                id="newPass" 
                type="password" 
                className="account-input" 
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
              />
            </div>
            <div className="account-field">
              <label className="account-label" htmlFor="confirmPass">
                Confirm New Password
              </label>
              <input
                id="confirmPass"
                type="password"
                className="account-input"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
              />
            </div>
          </div>
          <div className="account-actions">
            {passError && <p className="account-error" style={{ color: "red", margin: "10px 0", fontSize: "0.9em" }}>{passError}</p>}
            {passSuccess && <p className="account-success">Password updated successfully!</p>}
            <button type="button" className="account-button" onClick={handlePasswordReset}>
              Update Password
            </button>
          </div>
        </section>

        {/* logout button at the bottom, clears storage and goes home */}
        <button type="button" className="account-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </main>
  );
}
