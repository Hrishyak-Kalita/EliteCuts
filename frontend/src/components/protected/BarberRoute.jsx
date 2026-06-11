import { Navigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { useProfile } from "../../context/ProfileContext";

const BarberRoute = ({
  children,
}) => {

  const { user, loading } =
    useAuth();

  const {
    profileData,
    loading: profileLoading,
  } = useProfile();

  // LOADING

  if (
    loading ||
    profileLoading
  ) {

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

  // NOT BARBER

  if (
    profileData?.role !==
    "barber"
  ) {

    return (
      <Navigate
        to="/"
        replace
      />
    );
  }

  return children;
};

export default BarberRoute;