import { Navigate, Outlet } from "react-router-dom";
import Loader from "../common/Loader";
import { useAuth } from "../../contexts/AuthContext";

const ProtectedRoute = () => {
  const {
    user,
    loading,
  } = useAuth();

  if (loading) {
    return <Loader />;
  }

  if (!user) {
    return (
      <Navigate
        replace
        to="/login"
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;