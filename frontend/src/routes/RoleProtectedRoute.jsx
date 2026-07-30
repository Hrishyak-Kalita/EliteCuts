import {
  Navigate,
} from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";

import { useProfile } from "../contexts/ProfileContext";

const RoleProtectedRoute = ({
  children,

  allowedRole,
}) => {
  const { user } =
    useAuth();

  const {
    profileData,

    loading,
  } = useProfile();

  // LOADING

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center text-white">

        Loading...

      </div>
    );
  }

  // NOT LOGGED IN

  if (!user) {
    return (
      <Navigate to="/login" />
    );
  }

  // ROLE CHECK

  if (
    profileData?.role !==
    allowedRole
  ) {
    return (
      <Navigate to="/" />
    );
  }

  return children;
};

export default RoleProtectedRoute;