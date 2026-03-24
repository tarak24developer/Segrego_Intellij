import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleLinks = {
  HOUSEHOLD: [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/requests/create", label: "Create Request" }
  ],
  VENDOR: [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/vendor", label: "Vendor Panel" }
  ],
  ADMIN: [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/admin", label: "Admin Panel" }
  ]
};

export default function AppShell({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <Link to="/dashboard" className="text-2xl font-bold tracking-tight text-ink">
              SegreGo
            </Link>
            <p className="text-sm text-ink/65">Decentralized organic waste collection</p>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <nav className="flex flex-wrap gap-2">
              {roleLinks[user?.role]?.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive ? "bg-ink text-white" : "bg-leaf/70 text-ink hover:bg-leaf"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold">{user?.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-moss">{user?.role}</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#9d5e24]"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-[2rem] bg-ink px-6 py-8 text-white shadow-panel">
          <p className="text-xs uppercase tracking-[0.35em] text-leaf/80">SegreGo workspace</p>
          <h1 className="mt-3 text-3xl font-bold">{title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/75">{subtitle}</p>
        </div>
        {children}
      </main>
    </div>
  );
}
