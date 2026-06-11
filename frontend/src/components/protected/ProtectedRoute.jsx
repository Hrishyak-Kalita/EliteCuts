import { Navigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({
  children,
}) => {

  const { user, loading } =
    useAuth();

  // LOADING

  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center text-white">

        Loading...

      </div>
    );
  }

  // NOT LOGGED IN

  if (!user) {

    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;