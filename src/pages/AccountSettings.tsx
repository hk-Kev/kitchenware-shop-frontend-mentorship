import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AccountSettings.css";

export default function AccountSettings() {
  // so we can bounce people around after logout or if they aren't logged in
  const navigate = useNavigate();

  // grab the logged in user out of local storage
  const savedUser = localStorage.getItem("kitchenbasics_user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  // kicking them out if not logged in
  if (!user) {
    navigate("/signin");
    return null;
  }

  // form fields pre-filled from the saved user (name might be empty)
  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");

  // saving new profile details back into local storage
  function handleSave() {
    const updatedUser = { ...user, name: name, email: email };
    localStorage.setItem("kitchenbasics_user", JSON.stringify(updatedUser));
    alert("Profile updated");
  }

  // clears local storage and sends them back home
  function handleLogout() {
    localStorage.removeItem("kitchenbasics_user");
    navigate("/");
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
              />
            </div>
            <div className="account-field">
              <label className="account-label" htmlFor="newPass">
                New Password
              </label>
              <input id="newPass" type="password" className="account-input" />
            </div>
            <div className="account-field">
              <label className="account-label" htmlFor="confirmPass">
                Confirm New Password
              </label>
              <input
                id="confirmPass"
                type="password"
                className="account-input"
              />
            </div>
          </div>
          <div className="account-actions">
            <button type="button" className="account-button">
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
