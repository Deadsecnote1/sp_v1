import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";
import { saveUser } from "../lib/auth";
import { ROLES } from "../constants";

export default function Register() {
  const navigate = useNavigate();
  const { success } = useNotification();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Tourist",
    nic: "",
    nicImage: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    if (!ROLES.includes(form.role)) e.role = "Please select a role";
    if (form.role === "Agent" || form.role === "Hotel Manager") {
      if (!form.nic.trim()) e.nic = "NIC number is required for this role";
      if (!form.nicImage) e.nicImage = "NIC image upload is required for this role";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const user = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role: form.role,
      language: "English",
      phone: "",
      address: "",
      profilePicture: "",
      nicPassport: form.nic.trim(),
      nicImage: form.nicImage,
      billingAddress: "",
      savedPaymentMethods: [],
      businessName: "",
      businessRegistrationNumber: "",
      contactEmailBookings: "",
      employeeId: "",
    };
    saveUser(user);
    success("Registration successful! You can now log in.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">Sign Up</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className={`w-full px-3 py-2 border rounded-lg ${errors.name ? "border-red-500" : "border-slate-300"}`}
              placeholder="Your name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className={`w-full px-3 py-2 border rounded-lg ${errors.email ? "border-red-500" : "border-slate-300"}`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
            <select
              value={form.role}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  role: e.target.value,
                  // Clear NIC if switching to roles that don't require it
                  nic: e.target.value === "Agent" || e.target.value === "Hotel Manager" ? f.nic : "",
                  nicImage: e.target.value === "Agent" || e.target.value === "Hotel Manager" ? f.nicImage : "",
                }))
              }
              className={`w-full px-3 py-2 border rounded-lg bg-white ${errors.role ? "border-red-500" : "border-slate-300"}`}
            >
              {ROLES.filter((r) => r !== "Admin").map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role}</p>}
          </div>
          {(form.role === "Agent" || form.role === "Hotel Manager") && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">NIC Number</label>
                <input
                  type="text"
                  value={form.nic}
                  onChange={(e) => setForm((f) => ({ ...f, nic: e.target.value }))}
                  className={`w-full px-3 py-2 border rounded-lg ${errors.nic ? "border-red-500" : "border-slate-300"}`}
                  placeholder="NIC number"
                />
                {errors.nic && <p className="text-red-500 text-sm mt-1">{errors.nic}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">NIC Image (front or scanned copy)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) {
                      setForm((f) => ({ ...f, nicImage: "" }));
                      return;
                    }
                    const reader = new FileReader();
                    reader.onload = () => {
                      setForm((f) => ({ ...f, nicImage: reader.result || "" }));
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="w-full text-sm text-slate-700"
                />
                {errors.nicImage && <p className="text-red-500 text-sm mt-1">{errors.nicImage}</p>}
              </div>
            </>
          )}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              className={`w-full px-3 py-2 border rounded-lg ${errors.password ? "border-red-500" : "border-slate-300"}`}
              placeholder="••••••••"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
            <input
              type="password"
              value={form.confirmPassword}
              onChange={(e) => setForm((f) => ({ ...f, confirmPassword: e.target.value }))}
              className={`w-full px-3 py-2 border rounded-lg ${errors.confirmPassword ? "border-red-500" : "border-slate-300"}`}
              placeholder="••••••••"
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-slate-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-slate-800 font-medium hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
