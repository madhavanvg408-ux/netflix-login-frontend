import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Input from "../components/Input";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter valid email";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    return errs;
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: "" }));
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/signup", form);
      if (res.data.success) {
        alert("Signup successful! Please log in.");
        navigate("/login");
      } else {
        setServerError(res.data.message || "Signup failed");
      }
    } catch (err) {
      setServerError(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold mb-4">Sign Up</h1>
        {serverError && <div className="mb-4 text-red-400">{serverError}</div>}

        <form onSubmit={handleSubmit} className="bg-black/80 p-8 rounded">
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
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            placeholder="Your password"
            error={errors.password}
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 mt-2 rounded bg-red-600 font-semibold hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>

          {/* -------------------- */}
          {/* LOGIN LINK */}
          {/* -------------------- */}
          <div className="mt-4 text-sm text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="text-red-600 hover:underline">
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
