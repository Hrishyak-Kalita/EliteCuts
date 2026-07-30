import {
  useState,
  useEffect,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  X,
  Mail,
  Lock,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";

import { useProfile } from "../../contexts/ProfileContext";

const Login = () => {
  const navigate =
    useNavigate();

  const {
    login,

    googleLogin,
  } = useAuth();

  const {
    profileData,

    loading,
  } = useProfile();

  const [email, setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const [authLoading,
    setAuthLoading] =
    useState(false);

  // REDIRECT AFTER PROFILE LOAD

  useEffect(() => {

    // WAIT FOR PROFILE

    if (
      loading
    ) {
      return;
    }

    // NO PROFILE

    if (
      !profileData
    ) {
      return;
    }

    // ADMIN

    if (
      profileData.role ===
      "admin"
    ) {
      navigate(
        "/admin-dashboard"
      );

      return;
    }

    // BARBER

    if (
      profileData.role ===
      "barber"
    ) {
      navigate(
        "/barber-dashboard"
      );

      return;
    }

    // USER

    navigate("/dashboard");

  }, [
    profileData,
    loading,
    navigate,
  ]);

  // EMAIL LOGIN

  const handleLogin =
    async (e) => {
      e.preventDefault();

      try {
        setAuthLoading(
          true
        );

        await login(
          email,
          password
        );

        toast.success(
          "Login successful"
        );

      } catch (error) {

        toast.error(
          error.message
        );

      } finally {
        setAuthLoading(
          false
        );
      }
    };

  // GOOGLE LOGIN

  const handleGoogleLogin =
    async () => {
      try {
        setAuthLoading(
          true
        );

        await googleLogin();

        toast.success(
          "Google login successful"
        );

      } catch (error) {

        toast.error(
          error.message
        );

      } finally {
        setAuthLoading(
          false
        );
      }
    };

  return (
    <div className="min-h-screen bg-[#0b0b0b] flex items-center justify-center px-4 text-white relative">

      {/* CLOSE */}

      <button
        onClick={() =>
          navigate("/")
        }
        className="absolute top-6 right-6 glass p-3 rounded-full hover:bg-white/10 transition"
      >

        <X size={22} />

      </button>

      {/* CARD */}

      <div className="glass rounded-3xl p-8 md:p-10 w-full max-w-md">

        {/* HEADER */}

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold mb-3">

            Welcome Back

          </h1>

          <p className="text-gray-400">

            Login to continue your grooming journey.

          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={
            handleLogin
          }
          className="space-y-6"
        >

          {/* EMAIL */}

          <div>

            <label className="block mb-2 text-sm">

              Email

            </label>

            <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-xl px-4 py-4">

              <Mail size={18} />

              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="bg-transparent outline-none w-full"
                required
              />

            </div>

          </div>

          {/* PASSWORD */}

          <div>

            <label className="block mb-2 text-sm">

              Password

            </label>

            <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-xl px-4 py-4">

              <Lock size={18} />

              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="bg-transparent outline-none w-full"
                required
              />

            </div>

          </div>

          {/* LOGIN BUTTON */}

          <button
            disabled={
              authLoading
            }
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-70 py-4 rounded-xl font-semibold transition"
          >

            {authLoading
              ? "Logging in..."
              : "Login"}

          </button>

        </form>

        {/* DIVIDER */}

        <div className="flex items-center gap-4 my-8">

          <div className="flex-1 h-[1px] bg-white/10" />

          <span className="text-gray-400 text-sm">

            OR

          </span>

          <div className="flex-1 h-[1px] bg-white/10" />

        </div>

        {/* GOOGLE */}

        <button
          onClick={
            handleGoogleLogin
          }
          disabled={
            authLoading
          }
          className="w-full border border-white/10 hover:bg-white/5 py-4 rounded-xl transition"
        >

          Continue with Google

        </button>

        {/* SIGNUP */}

        <p className="text-center text-gray-400 mt-8 text-sm">

          Don&apos;t have an account?{" "}

          <Link
            to="/signup"
            className="text-orange-400 hover:text-orange-300"
          >

            Signup

          </Link>

        </p>

      </div>

    </div>
  );
};

export default Login;