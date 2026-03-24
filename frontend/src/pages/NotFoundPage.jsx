import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="rounded-[2rem] bg-white p-10 text-center shadow-panel">
        <p className="text-sm uppercase tracking-[0.35em] text-moss">404</p>
        <h1 className="mt-4 text-3xl font-bold text-ink">Page not found</h1>
        <Link
          to="/dashboard"
          className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white"
        >
          Go to dashboard
        </Link>
      </div>
    </div>
  );
}
