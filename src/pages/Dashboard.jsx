import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../lib/auth";

const ROLE_LABELS = {
  Tourist: "Tourist Dashboard",
  Agent: "Agent Dashboard",
  "Hotel Manager": "Hotel Manager Dashboard",
  Admin: "Admin Dashboard",
};

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!getCurrentUser()) {
      navigate("/login");
    }
  }, [navigate]);

  const user = getCurrentUser();
  if (!user) return null;

  const title = ROLE_LABELS[user.role] ?? "Dashboard";

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-slate-800">{title}</span>
          <div className="flex gap-4">
            <Link to="/profile" className="text-slate-600 hover:text-slate-800 text-sm">
              Edit Profile
            </Link>
            <Link to="/payment" className="text-slate-600 hover:text-slate-800 text-sm">
              Payment
            </Link>
            <Link to="/invoice" className="text-slate-600 hover:text-slate-800 text-sm">
              Invoice
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="text-slate-600 hover:text-slate-800 text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
      <div className="max-w-2xl mx-auto py-12 px-4 text-center">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-slate-800 mb-2">{title}</h1>
          <p className="text-slate-500 mb-8">
            This is a placeholder for the {user.role} dashboard. Full dashboard features are implemented by other team modules.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/profile"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition"
            >
              Edit Profile
            </Link>
            {user.role === "Tourist" && (
              <>
                <Link
                  to="/payment"
                  className="inline-flex items-center justify-center px-5 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition"
                >
                  Payment
                </Link>
                <Link
                  to="/invoice"
                  className="inline-flex items-center justify-center px-5 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition"
                >
                  Invoice
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
