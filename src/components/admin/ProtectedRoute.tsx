import { Navigate, Outlet } from "react-router-dom";

// one guard for the whole admin section, bouncing non-admins away globally
export default function ProtectedRoute() {
  // pulling whoever is logged in out of local storage
  const savedUser = localStorage.getItem("kitchenbasics_user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  // not logged in, or logged in but not an admin, so send them to sign in
  if (!user || user.role !== "admin") {
    // replace so the back button doesn't drop them right back here
    return <Navigate replace to="/signin" />;
  }

  // all good, render whichever admin page they asked for
  return <Outlet />;
}
