import { useState } from "react";

import {
  FaGoogle,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { IoClose } from "react-icons/io5";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import AuthLayout from "../../layouts/AuthLayout";

import { useAuth } from "../../contexts/AuthContext";

const Signup = () => {
  const navigate = useNavigate();

  const {
    signup,
    googleLogin,
  } = useAuth();

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  // HANDLE CHANGE

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  // SIGNUP

  const handleSignup = async (
    e
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      await signup(
        formData.name,
        formData.email,
        formData.password
      );

      toast.success(
        "Account created successfully"
      );

      // WAIT FOR PROFILE CREATION

      setTimeout(() => {
        navigate("/");
      }, 500);

    } catch (error) {
      toast.error(error.message);

    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN

  const handleGoogleLogin =
    async () => {
      try {
        setLoading(true);

        await googleLogin();

        toast.success(
          "Login successful"
        );

        // WAIT FOR PROFILE SYNC

        setTimeout(() => {
          navigate("/");
        }, 500);

      } catch (error) {
        toast.error(error.message);

      } finally {
        setLoading(false);
      }
    };

  return (
    <AuthLayout>

      <div className="relative w-full max-w-md glass rounded-3xl p-8">

        {/* CLOSE */}

        <button
          onClick={() =>
            navigate("/")
          }
          className="absolute top-5 right-5 text-2xl text-gray-400 hover:text-white"
        >

          <IoClose />

        </button>

        <h2 className="text-4xl font-bold mb-2">

          Create Account

        </h2>

        <p className="text-gray-400 mb-8">

          Join EliteCuts today.

        </p>

        <form
          onSubmit={
            handleSignup
          }
        >

          {/* NAME */}

          <div className="mb-5">

            <label className="block mb-2 text-sm">

              Full Name

            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={
                handleChange
              }
              required
              placeholder="Enter your name"
              className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
            />

          </div>

          {/* EMAIL */}

          <div className="mb-5">

            <label className="block mb-2 text-sm">

              Email Address

            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={
                handleChange
              }
              required
              placeholder="Enter your email"
              className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
            />

          </div>

          {/* PASSWORD */}

          <div className="mb-6">

            <label className="block mb-2 text-sm">

              Password

            </label>

            <div className="relative">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
                required
                placeholder="Create password"
                className="w-full bg-transparent border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-orange-500"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >

                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}

              </button>

            </div>

          </div>

          {/* BUTTON */}

          <button
            disabled={loading}
            className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-xl font-semibold"
          >

            {loading
              ? "Creating..."
              : "Create Account"}

          </button>

        </form>

        {/* DIVIDER */}

        <div className="flex items-center gap-4 my-6">

          <div className="flex-1 h-[1px] bg-white/10"></div>

          <span className="text-gray-500 text-sm">

            OR

          </span>

          <div className="flex-1 h-[1px] bg-white/10"></div>

        </div>

        {/* GOOGLE */}

        <button
          onClick={
            handleGoogleLogin
          }
          className="w-full border border-white/10 hover:border-orange-500 transition py-4 rounded-xl flex items-center justify-center gap-3"
        >

          <FaGoogle />

          Continue with Google

        </button>

        {/* LOGIN */}

        <p className="text-gray-400 text-center mt-8">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-orange-400"
          >

            Login

          </Link>

        </p>

      </div>

    </AuthLayout>
  );
};

export default Signup;