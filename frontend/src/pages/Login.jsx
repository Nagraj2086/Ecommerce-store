import { useState } from "react";

import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  LogIn,
  Eye,
  EyeOff,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();
  const location = useLocation();

  const {
    login,
    isAuthenticated,
    loading: authLoading,
  } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState(
    location.state?.message || ""
  );

  const redirectTo =
    location.state?.from || "/";

  // Already logged in

  if (!authLoading && isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (
      !formData.username.trim() ||
      !formData.password
    ) {
      setError("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {

      await login({
        username: formData.username.trim(),
        password: formData.password,
      });

      navigate(redirectTo, {
        replace: true,
      });

    } catch (error) {

      console.error(error);

      const status = error.response?.status;

      if (status === 401) {

        setError("Invalid username or password.");

      } else if (error.response?.data?.detail) {

        setError(error.response.data.detail);

      } else {

        setError(
          "Unable to log in. Please check the server and try again."
        );

      }

    } finally {

      setSubmitting(false);

    }

  };

  if (authLoading) {
    return (
      <div className="text-center py-20">
        Checking your session...
      </div>
    );
  }

  return (

    <div className="min-h-[75vh] bg-gray-50 flex items-center justify-center px-4 py-12">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-8">

        <div className="text-center">

          <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">

            <LogIn size={28} />

          </div>

          <h1 className="text-3xl font-bold mt-5">

            Welcome Back

          </h1>

          <p className="text-gray-500 mt-2">

            Login to continue shopping.

          </p>

        </div>

        {/* Error */}

        {error && (

          <div
            role="alert"
            className="bg-red-50 text-red-600 border border-red-200 rounded-lg p-3 mt-6 text-sm"
          >

            {error}

          </div>

        )}

        {/* Success */}

        {success && (

          <div
            role="status"
            className="bg-green-50 text-green-700 border border-green-200 rounded-lg p-3 mt-6 text-sm"
          >

            {success}

          </div>

        )}

        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-5"
        >

          {/* Username */}

          <div>

            <label
              htmlFor="login-username"
              className="block font-medium mb-2"
            >

              Username

            </label>

            <input
              id="login-username"
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
              className="w-full border rounded-lg px-4 py-3 outline-green-600"
            />

          </div>

          {/* Password */}

          <div>

            <label
              htmlFor="login-password"
              className="block font-medium mb-2"
            >

              Password

            </label>

            <div className="relative">

              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="current-password"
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

          </div>

          {/* Login Button */}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50"
          >

            {submitting ? "Logging in..." : "Login"}

          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-green-600 font-semibold hover:underline"
          >

            Register

          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;