import { useEffect, useState } from "react";
import client from "../api/client";
import AppShell from "../components/AppShell";

export default function VendorPanelPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [vendorLocation, setVendorLocation] = useState(null);

  const loadRequests = async () => {
    try {
      if (!vendorLocation) {
        setError("Allow location access to load nearby requests.");
        setLoading(false);
        return;
      }
      const { data } = await client.get("/vendor/requests", {
        params: {
          latitude: vendorLocation.latitude,
          longitude: vendorLocation.longitude,
          radiusKm: 10
        }
      });
      setRequests(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setVendorLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      () => {
        setError("Unable to detect vendor location.");
        setLoading(false);
      }
    );
  }, []);

  useEffect(() => {
    if (vendorLocation) {
      loadRequests();
    }
  }, [vendorLocation]);

  const handleAction = async (path) => {
    try {
      await client.post(path);
      await loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || "Action failed.");
    }
  };

  const pending = requests.filter((request) => request.status === "PENDING").length;
  const accepted = requests.filter((request) => request.status === "ACCEPTED").length;
  const completed = requests.filter((request) => request.status === "COMPLETED").length;

  return (
    <AppShell
      title="Vendor panel"
      subtitle="Review nearby organic waste requests, claim work, and close the pickup loop."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Available requests</p>
          <p className="mt-3 text-3xl font-bold">{pending}</p>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Accepted by you</p>
          <p className="mt-3 text-3xl font-bold">{accepted}</p>
        </div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-panel">
          <p className="text-sm text-ink/60">Completed by you</p>
          <p className="mt-3 text-3xl font-bold">{completed}</p>
        </div>
      </div>

      <section className="mt-8 rounded-[1.75rem] bg-white p-6 shadow-panel">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Pickup queue</h2>
            <p className="text-sm text-ink/60">Pending requests plus work currently assigned to you.</p>
          </div>
          <button
            type="button"
            onClick={loadRequests}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-ink/60">Loading requests...</p>
        ) : error ? (
          <p className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>
        ) : requests.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-mist px-4 py-6 text-sm text-ink/60">No requests available.</p>
        ) : (
          <div className="mt-6 grid gap-4">
            {requests.map((request) => (
              <article key={request.id} className="rounded-2xl border border-ink/10 p-5">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="text-lg font-semibold">{request.location}</p>
                    <p className="mt-1 text-sm text-ink/60">
                      Household: {request.userName} ({request.userEmail})
                    </p>
                    <p className="mt-1 text-sm text-ink/50">
                      Created on {new Date(request.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-leaf px-3 py-1 text-xs font-semibold tracking-[0.2em] text-moss">
                      {request.status}
                    </span>
                    {request.status === "PENDING" && (
                      <button
                        type="button"
                        onClick={() => handleAction(`/vendor/accept/${request.id}`)}
                        className="rounded-full bg-moss px-4 py-2 text-sm font-semibold text-white"
                      >
                        Accept
                      </button>
                    )}
                    {request.status === "ACCEPTED" && request.assignedVendorEmail && (
                      <button
                        type="button"
                        onClick={() => handleAction(`/vendor/complete/${request.id}`)}
                        className="rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white"
                      >
                        Mark completed
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </AppShell>
  );
}
