import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Input from "../components/Input";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};

    if (!form.email) {
      errs.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      errs.email = "Enter a valid email";
    }

    if (!form.password) {
      errs.password = "Password is required";
    } else if (form.password.length < 6) {
      errs.password = "Password must be at least 6 characters";
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      const res = await axios.post(
        "https://netflix-login-backend-pi.vercel.app/api/login",
        form
      );

      if (res.data.success) {
        navigate("/dashboard");
      } else {
        setServerError(res.data.message || "Invalid credentials");
      }
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Unable to login. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-black">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-1 text-white">Sign In</h1>
        <p className="text-sm text-gray-400 mb-6">
          Enter your account to continue
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-black/80 p-8 rounded"
        >
          {serverError && (
            <div className="mb-4 text-red-400">{serverError}</div>
          )}

          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="name@example.com"
            error={errors.email}
          />

          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            placeholder="Your password"
            error={errors.password}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-4 rounded bg-red-600 font-semibold hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <div className="mt-4 text-sm text-gray-400">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="text-red-600 hover:underline">
              Sign Up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
