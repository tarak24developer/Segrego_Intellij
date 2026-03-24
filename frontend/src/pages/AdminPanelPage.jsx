import { useEffect, useState } from "react";
import client from "../api/client";
import AppShell from "../components/AppShell";

export default function AdminPanelPage() {
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const [usersResponse, requestsResponse] = await Promise.all([
          client.get("/admin/users"),
          client.get("/admin/requests")
        ]);
        setUsers(usersResponse.data);
        setRequests(requestsResponse.data);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load admin data.");
      } finally {
        setLoading(false);
      }
    };

    loadAdminData();
  }, []);

  const households = users.filter((user) => user.role === "HOUSEHOLD").length;
  const vendors = users.filter((user) => user.role === "VENDOR").length;
  const completed = requests.filter((request) => request.status === "COMPLETED").length;

  return (
    <AppShell
      title="Admin panel"
      subtitle="Track platform health, inspect users, and understand operational flow across the network."
    >
      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Total users</p>
          <p className="mt-3 text-3xl font-bold">{users.length}</p>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Households</p>
          <p className="mt-3 text-3xl font-bold">{households}</p>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Vendors</p>
          <p className="mt-3 text-3xl font-bold">{vendors}</p>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Completed pickups</p>
          <p className="mt-3 text-3xl font-bold">{completed}</p>
        </div>
      </div>

      {loading ? (
        <p className="mt-8 text-sm text-ink/60">Loading admin dashboard...</p>
      ) : error ? (
        <p className="mt-8 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : (
        <div className="mt-8 grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
          <section className="rounded-[1.75rem] bg-white p-6 shadow-panel">
            <h2 className="text-xl font-semibold">Users</h2>
            <p className="mt-1 text-sm text-ink/60">All registered accounts.</p>
            <div className="mt-6 space-y-3">
              {users.map((user) => (
                <div key={user.id} className="rounded-2xl border border-ink/10 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-ink/60">{user.email}</p>
                    </div>
                    <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold tracking-[0.2em] text-moss">
                      {user.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-[1.75rem] bg-white p-6 shadow-panel">
            <h2 className="text-xl font-semibold">Pickup requests</h2>
            <p className="mt-1 text-sm text-ink/60">Full request ledger across the platform.</p>
            <div className="mt-6 space-y-3">
              {requests.map((request) => (
                <div key={request.id} className="rounded-2xl border border-ink/10 p-4">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="font-semibold">{request.location}</p>
                      <p className="text-sm text-ink/60">
                        Household: {request.userName} ({request.userEmail})
                      </p>
                      <p className="text-sm text-ink/50">
                        Vendor: {request.assignedVendorName || "Unassigned"}
                      </p>
                    </div>
                    <span className="rounded-full bg-leaf px-3 py-1 text-xs font-semibold tracking-[0.2em] text-moss">
                      {request.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </AppShell>
  );
}
