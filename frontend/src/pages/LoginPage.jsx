import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const response = await login(form);
      navigate(response.role === "HOUSEHOLD" ? "/dashboard" : response.role === "VENDOR" ? "/vendor" : "/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to login.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-panel lg:grid-cols-[1.1fr_0.9fr]">
        <section className="bg-ink px-8 py-12 text-white sm:px-12">
          <p className="text-sm uppercase tracking-[0.35em] text-leaf/80">SegreGo</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight">
            Organic waste pickup, coordinated locally.
          </h1>
          <p className="mt-4 max-w-md text-white/75">
            Households request pickup, vendors collect efficiently, and admins monitor operations in one place.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["HOUSEHOLD", "VENDOR", "ADMIN"].map((role) => (
              <div key={role} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs tracking-[0.3em] text-leaf/70">{role}</p>
                <p className="mt-2 text-sm text-white/75">
                  {role === "HOUSEHOLD" && "Create and track pickups"}
                  {role === "VENDOR" && "Accept and complete requests"}
                  {role === "ADMIN" && "Audit users and system demand"}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-8 py-12 sm:px-12">
          <h2 className="text-3xl font-bold text-ink">Sign in</h2>
          <p className="mt-2 text-sm text-ink/60">Use your SegreGo credentials to continue.</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
                required
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-ink">Password</span>
              <input
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
                required
              />
            </label>

            {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-moss px-4 py-3 font-semibold text-white transition hover:bg-[#2e5744] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink/60">
            New here?{" "}
            <Link to="/register" className="font-semibold text-moss">
              Create an account
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
