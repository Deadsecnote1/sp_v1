import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";
import { login, getRememberMe, setRememberMe } from "../lib/auth";

export default function Login() {
  const navigate = useNavigate();
  const { error: showError } = useNotification();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMeState] = useState(false);

  useEffect(() => {
    setRememberMeState(getRememberMe());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = login(email.trim(), password);
    if (user) {
      setRememberMe(rememberMe);
      navigate("/dashboard");
    } else {
      showError("Invalid email or password. Try test user: tourist@test.com / test123");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">Log In</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              placeholder="••••••••"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMeState(e.target.checked)}
                className="rounded border-slate-300"
              />
              <span className="text-sm text-slate-700">Remember Me</span>
            </label>
            <Link to="/forgot-password" className="text-sm text-slate-600 hover:underline">
              Forgot Password?
            </Link>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition"
          >
            Log In
          </button>
        </form>
        <p className="mt-4 text-center text-slate-600 text-sm">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-slate-800 font-medium hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
