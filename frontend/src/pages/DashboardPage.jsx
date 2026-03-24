import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import client from "../api/client";
import AppShell from "../components/AppShell";
import { useAuth } from "../context/AuthContext";

function StatCard({ label, value, accent }) {
  return (
    <div className={`rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-panel ${accent}`}>
      <p className="text-sm text-ink/60">{label}</p>
      <p className="mt-3 text-3xl font-bold text-ink">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(user?.role === "HOUSEHOLD");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.role !== "HOUSEHOLD") {
      return;
    }

    const loadRequests = async () => {
      try {
        const { data } = await client.get("/request/my");
        setRequests(data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load requests.");
      } finally {
        setLoading(false);
      }
    };

    loadRequests();
  }, [user]);

  if (user?.role === "VENDOR") {
    return <Navigate to="/vendor" replace />;
  }

  if (user?.role === "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  const completed = requests.filter((request) => request.status === "COMPLETED").length;
  const active = requests.filter((request) => request.status !== "COMPLETED").length;

  return (
    <AppShell
      title="Household dashboard"
      subtitle="Request pickups, monitor progress, and keep your neighborhood's organic waste flow transparent."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total requests" value={requests.length} accent="bg-white" />
        <StatCard label="Active pickups" value={active} accent="bg-leaf/50" />
        <StatCard label="Completed pickups" value={completed} accent="bg-[#f4e6d8]" />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <section className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">My pickup requests</h2>
              <p className="text-sm text-ink/60">Current and historical requests.</p>
            </div>
            <Link
              to="/requests/create"
              className="rounded-full bg-moss px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2e5744]"
            >
              New request
            </Link>
          </div>

          {loading ? (
            <p className="mt-6 text-sm text-ink/60">Loading requests...</p>
          ) : error ? (
            <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
          ) : requests.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-mist px-4 py-6 text-sm text-ink/60">
              No pickup requests yet. Create your first request.
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="rounded-2xl border border-ink/10 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-ink">{request.location}</p>
                      <p className="text-sm text-ink/55">
                        Created on {new Date(request.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <span className="rounded-full bg-leaf px-3 py-1 text-xs font-semibold tracking-[0.2em] text-moss">
                      {request.status}
                    </span>
                  </div>
                  {request.assignedVendorName && (
                    <p className="mt-3 text-sm text-ink/65">
                      Assigned vendor: {request.assignedVendorName} ({request.assignedVendorEmail})
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <h2 className="text-xl font-semibold">Status guide</h2>
          <div className="mt-5 space-y-4 text-sm text-ink/65">
            <div className="rounded-2xl bg-mist p-4">
              <p className="font-semibold text-ink">PENDING</p>
              <p>Waiting for a local vendor to accept the pickup.</p>
            </div>
            <div className="rounded-2xl bg-mist p-4">
              <p className="font-semibold text-ink">ACCEPTED</p>
              <p>A vendor is assigned and pickup is underway.</p>
            </div>
            <div className="rounded-2xl bg-mist p-4">
              <p className="font-semibold text-ink">COMPLETED</p>
              <p>The waste has been collected successfully.</p>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
