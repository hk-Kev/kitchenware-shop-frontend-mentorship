import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AccountSettings.css";

export default function AccountSettings() {
  // so we can bounce people around after logout or if they aren't logged in
  const navigate = useNavigate();

  // grab the logged in user out of local storage
  const savedUser = localStorage.getItem("kitchenbasics_user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  // form fields pre-filled from the saved user (name might be empty)
  const [name, setName] = useState(user ? user.name || "" : "");
  const [email, setEmail] = useState(user ? user.email || "" : "");

  // controls the little "Profile saved!" message under the button
  const [showSuccess, setShowSuccess] = useState(false);

  // kicking them out if not logged in, done in an effect so the hooks above
  // always run in the same order
  useEffect(() => {
    if (!savedUser) {
      navigate("/signin");
    }
  }, [savedUser, navigate]);

  // saving new profile details back into local storage
  function handleSave() {
    const updatedUser = { ...user, name: name, email: email };
    localStorage.setItem("kitchenbasics_user", JSON.stringify(updatedUser));
    setShowSuccess(true);
  }

  // clears local storage and sends them back home
  function handleLogout() {
    localStorage.removeItem("kitchenbasics_user");
    navigate("/");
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
