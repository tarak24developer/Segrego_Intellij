import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";
import AppShell from "../components/AppShell";

export default function CreateRequestPage() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [coordinates, setCoordinates] = useState({ latitude: "", longitude: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude.toFixed(6),
          longitude: position.coords.longitude.toFixed(6)
        });
      },
      () => setError("Unable to detect your location. Enter coordinates manually.")
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await client.post("/request", {
        location,
        latitude: Number(coordinates.latitude),
        longitude: Number(coordinates.longitude)
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell
      title="Create pickup request"
      subtitle="Share your location and route the request into the local vendor network."
    >
      <div className="mx-auto max-w-2xl rounded-[1.75rem] bg-white p-6 shadow-panel sm:p-8">
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="location" className="mb-2 block text-sm font-medium text-ink">
              Pickup location
            </label>
            <textarea
              id="location"
              rows="5"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
              placeholder="Enter full pickup address or area landmark"
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="latitude" className="mb-2 block text-sm font-medium text-ink">
                Latitude
              </label>
              <input
                id="latitude"
                type="number"
                step="any"
                value={coordinates.latitude}
                onChange={(event) =>
                  setCoordinates((prev) => ({ ...prev, latitude: event.target.value }))
                }
                className="w-full rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
                required
              />
            </div>
            <div>
              <label htmlFor="longitude" className="mb-2 block text-sm font-medium text-ink">
                Longitude
              </label>
              <input
                id="longitude"
                type="number"
                step="any"
                value={coordinates.longitude}
                onChange={(event) =>
                  setCoordinates((prev) => ({ ...prev, longitude: event.target.value }))
                }
                className="w-full rounded-2xl border border-ink/10 bg-mist px-4 py-3 outline-none transition focus:border-moss"
                required
              />
            </div>
          </div>

          {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={detectLocation}
              className="rounded-2xl bg-ink px-6 py-3 font-semibold text-white transition hover:bg-[#0c1713]"
            >
              Use current location
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-2xl bg-moss px-6 py-3 font-semibold text-white transition hover:bg-[#2e5744] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? "Submitting..." : "Create request"}
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
