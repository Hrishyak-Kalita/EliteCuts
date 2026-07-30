import {
    Navigate,
    Outlet,
} from "react-router-dom";
import Loader from "../common/Loader";

import { useAuth } from "../../contexts/AuthContext";
import { useProfile } from "../../contexts/ProfileContext";

const RoleRoute = ({
    children,
    allowedRoles,
    redirectTo = "/",
}) => {
    const {
        user,
        loading: authLoading,
    } = useAuth();

    const {
        profileData,
        loading: profileLoading,
    } = useProfile();

    if (
        authLoading ||
        profileLoading
    ) {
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

    const roles = Array.isArray(
        allowedRoles,
    )
        ? allowedRoles
        : [allowedRoles];

    if (
        !roles.includes(
            profileData?.role,
        )
    ) {
        return (
            <Navigate
                replace
                to={redirectTo}
            />
        );
    }

    return <Outlet />;
};

export default RoleRoute;