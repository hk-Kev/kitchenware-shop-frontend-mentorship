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

  // clears local storage and sends them back home
  function handleLogout() {
    localStorage.removeItem("kitchenbasics_user");
    navigate("/");
  }

  return (
    <main className="account-page">
      <div className="account-container">
        <h1 className="account-title">Account Settings</h1>

        {/* profile section, shows who is logged in */}
        <section className="account-box">
          <h2 className="account-box-title">Profile</h2>
          <div className="account-fields">
            <div className="account-field">
              <span className="account-label">Email Address</span>
              <span className="account-value">{user.email}</span>
            </div>
            <div className="account-field">
              <span className="account-label">Role</span>
              <span className="account-value">{user.role}</span>
            </div>
          </div>
        </section>

        {/* update profile section, just the form fields from the template */}
        <section className="account-box">
          <h2 className="account-box-title">Update Profile</h2>
          <div className="account-fields">
            <div className="account-field">
              <label className="account-label" htmlFor="displayName">
                Display Name
              </label>
              <input
                id="displayName"
                type="text"
                className="account-input"
                placeholder="Your name"
              />
            </div>
            <div className="account-field">
              <label className="account-label" htmlFor="emailAddr">
                Email Address
              </label>
              <input
                id="emailAddr"
                type="email"
                className="account-input"
                defaultValue={user.email}
              />
            </div>
          </div>
          <div className="account-actions">
            <button type="button" className="account-button">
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
