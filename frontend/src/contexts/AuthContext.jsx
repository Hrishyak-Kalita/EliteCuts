import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import * as authService from "../services/authService";

const AuthContext = createContext(null);

export const useAuth = () =>
  useContext(AuthContext);

export default function AuthProvider({
  children,
}) {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const unsubscribe =
      authService.subscribeToAuth(
        (currentUser) => {
          setUser(currentUser);
          setLoading(false);
        },
        (error) => {
          console.error(
            "Auth subscription failed:",
            error,
          );
          setLoading(false);
        },
      );

    return unsubscribe;
  }, []);

  const signup =
    useCallback(
      async (
        name,
        email,
        password,
      ) =>
        authService.signup(
          name,
          email,
          password,
        ),
      [],
    );

  const login =
    useCallback(
      async (
        email,
        password,
      ) =>
        authService.login(
          email,
          password,
        ),
      [],
    );

  const googleLogin =
    useCallback(
      async () =>
        authService.googleLogin(),
      [],
    );

  const logout =
    useCallback(
      async () =>
        authService.logout(),
      [],
    );

  const value = useMemo(
    () => ({
      user,
      loading,
      signup,
      login,
      googleLogin,
      logout,
    }),
    [
      user,
      loading,
      signup,
      login,
      googleLogin,
      logout,
    ],
  );

  return (
    <AuthContext.Provider
      value={value}
    >
      {!loading &&
        children}
    </AuthContext.Provider>
  );
}