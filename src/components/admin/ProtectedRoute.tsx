import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// one guard for the whole admin section, bouncing non-admins away globally
export default function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  // wait until we know who they are before making a decision
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // not logged in, or logged in but not an admin, so send them to sign in
  if (!user || user.role !== "admin") {
    // replace so the back button doesn't drop them right back here
    return <Navigate replace to="/signin" />;
  }

  // all good, render whichever admin page they asked for
  return <Outlet />;
}
