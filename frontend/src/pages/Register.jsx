import { useState } from "react";

import {
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  UserPlus,
  Eye,
  EyeOff,
} from "lucide-react";

import { registerUser } from "../api/authApi";

import { useAuth } from "../context/AuthContext";

function Register() {

  const navigate = useNavigate();

  const {
    isAuthenticated,
    loading: authLoading,
  } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [errors, setErrors] = useState({});

  if (!authLoading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({});
  };

  // Frontend validation

  const validateForm = () => {

    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email = "Enter a valid email.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    if (!formData.confirm_password) {
      newErrors.confirm_password =
        "Confirm your password.";
    } else if (
      formData.password !==
      formData.confirm_password
    ) {
      newErrors.confirm_password =
        "Passwords do not match.";
    }

    return newErrors;

  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {

      await registerUser({
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        confirm_password:
          formData.confirm_password,
      });

      navigate("/login", {
        replace: true,
        state: {
          message:
            "Account created successfully. Please log in.",
        },
      });

    } catch (error) {

      console.error(error);

      if (
        error.response?.data &&
        typeof error.response.data === "object"
      ) {

        setErrors(error.response.data);

      } else {

        setErrors({
          general:
            "Registration failed. Please try again.",
        });

      }

    } finally {

      setSubmitting(false);

    }

  };

  // Convert DRF errors to readable strings

  const getError = (field) => {

    const message = errors[field];

    if (Array.isArray(message)) {
      return message.join(" ");
    }

    return typeof message === "string"
      ? message
      : "";

  };

  if (authLoading) {
    return (
      <div className="text-center py-20">
        Checking your session...
      </div>
    );
  }

  return (

    <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-lg bg-white border rounded-2xl shadow-sm p-8">

        <div className="text-center">

          <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">

            <UserPlus size={28} />

          </div>

          <h1 className="text-3xl font-bold mt-5">

            Create Account

          </h1>

          <p className="text-gray-500 mt-2">

            Join ShopEase and start shopping.

          </p>

        </div>

        {/* General error */}

        {(getError("general") ||
          getError("detail") ||
          getError("non_field_errors")) && (

          <div
            role="alert"
            className="bg-red-50 text-red-600 p-3 rounded-lg mt-6 text-sm"
          >

            {getError("general") ||
              getError("detail") ||
              getError("non_field_errors")}

          </div>

        )}

        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-4"
        >

          {/* Username */}

          <div>

            <label
              htmlFor="register-username"
              className="block font-medium mb-2"
            >

              Username

            </label>

            <input
              id="register-username"
              type="text"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
              className="w-full border rounded-lg px-4 py-3 outline-green-600"
            />

            {getError("username") && (

              <p className="text-red-600 text-sm mt-1">

                {getError("username")}

              </p>

            )}

          </div>

          {/* Email */}

          <div>

            <label
              htmlFor="register-email"
              className="block font-medium mb-2"
            >

              Email

            </label>

            <input
              id="register-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
              className="w-full border rounded-lg px-4 py-3 outline-green-600"
            />

            {getError("email") && (

              <p className="text-red-600 text-sm mt-1">

                {getError("email")}

              </p>

            )}

          </div>

          {/* Password */}

          <div>

            <label
              htmlFor="register-password"
              className="block font-medium mb-2"
            >

              Password

            </label>

            <div className="relative">

              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
                className="w-full border rounded-lg px-4 py-3 pr-12 outline-green-600"
              />

              <button
                type="button"
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >

                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}

              </button>

            </div>

            {getError("password") && (

              <p className="text-red-600 text-sm mt-1">

                {getError("password")}

              </p>

            )}

          </div>

          {/* Confirm Password */}

          <div>

            <label
              htmlFor="confirm-password"
              className="block font-medium mb-2"
            >

              Confirm Password

            </label>

            <input
              id="confirm-password"
              type={showPassword ? "text" : "password"}
              name="confirm_password"
              placeholder="Confirm your password"
              value={formData.confirm_password}
              onChange={handleChange}
              autoComplete="new-password"
              required
              className="w-full border rounded-lg px-4 py-3 outline-green-600"
            />

            {getError("confirm_password") && (

              <p className="text-red-600 text-sm mt-1">

                {getError("confirm_password")}

              </p>

            )}

          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50"
          >

            {submitting
              ? "Creating Account..."
              : "Create Account"}

          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-green-600 font-semibold hover:underline"
          >

            Login

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Register;