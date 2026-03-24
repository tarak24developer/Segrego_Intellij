import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roles = ["HOUSEHOLD", "VENDOR", "ADMIN"];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "HOUSEHOLD" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const response = await register(form);
      navigate(response.role === "HOUSEHOLD" ? "/dashboard" : response.role === "VENDOR" ? "/vendor" : "/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to register.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl rounded-[2rem] bg-white p-8 shadow-panel sm:p-10">
        <p className="text-sm uppercase tracking-[0.35em] text-moss">Create SegreGo account</p>
        <h1 className="mt-4 text-3xl font-bold text-ink">Register</h1>
        <p className="mt-2 text-sm text-ink/60">Select a role and start using the platform immediately.</p>

        <form className="mt-8 grid gap-4" onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={handleChange}
            className="rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            className="rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
            required
          />
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-2xl bg-ink px-4 py-3 font-semibold text-white transition hover:bg-[#0c1713] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-sm text-ink/60">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-moss">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
