import { useState } from "react";
import { Link } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";

export default function ForgotPassword() {
  const { alert } = useNotification();
  const [email, setEmail] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    alert("Check your email for the code");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-2 text-center">Forgot Password</h1>
        <p className="text-slate-600 text-sm text-center mb-6">
          Enter your email and we&apos;ll send you a verification code.
        </p>
        <form onSubmit={handleSend} className="space-y-4">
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
          <button
            type="submit"
            className="w-full py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition"
          >
            Send Code
          </button>
        </form>
        <p className="mt-4 text-center text-slate-600 text-sm">
          <Link to="/login" className="text-slate-800 font-medium hover:underline">Back to Log In</Link>
        </p>
      </div>
    </div>
  );
}
