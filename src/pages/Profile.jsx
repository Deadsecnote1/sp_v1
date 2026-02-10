import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";
import { getCurrentUser, setCurrentUser, logout } from "../lib/auth";
import { userProfile, LANGUAGES } from "../constants";

const defaultForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  language: "English",
  profilePicture: "",
  nicPassport: "",
  billingAddress: "",
  savedPaymentMethods: [],
  businessName: "",
  businessRegistrationNumber: "",
  contactEmailBookings: "",
  employeeId: "",
};

export default function Profile() {
  const navigate = useNavigate();
  const { success } = useNotification();
  const fileInputRef = useRef(null);
  const [form, setForm] = useState(defaultForm);
  const [newCard, setNewCard] = useState({ nickname: "", last4: "" });

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate("/login");
      return;
    }
    setForm({
      name: user.name ?? userProfile.name,
      email: user.email ?? userProfile.email,
      phone: user.phone ?? userProfile.phone,
      address: user.address ?? userProfile.address,
      language: user.language ?? userProfile.language,
      profilePicture: user.profilePicture ?? "",
      nicPassport: user.nicPassport ?? "",
      billingAddress: user.billingAddress ?? "",
      savedPaymentMethods: Array.isArray(user.savedPaymentMethods) ? user.savedPaymentMethods : [],
      businessName: user.businessName ?? "",
      businessRegistrationNumber: user.businessRegistrationNumber ?? "",
      contactEmailBookings: user.contactEmailBookings ?? "",
      employeeId: user.employeeId ?? "",
    });
  }, [navigate]);

  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setForm((f) => ({ ...f, profilePicture: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const current = getCurrentUser();
    if (!current) return;
    const updated = { ...current, ...form };
    setCurrentUser(updated);
    success("Profile updated successfully.");
  };

  const addSavedCard = () => {
    const nickname = newCard.nickname.trim();
    const last4 = newCard.last4.replace(/\D/g, "").slice(0, 4);
    if (!nickname || last4.length !== 4) return;
    const cards = form.savedPaymentMethods;
    const newCards = [...cards, { id: Date.now(), nickname, last4, isDefault: cards.length === 0 }];
    if (newCards.length === 1) newCards[0].isDefault = true;
    setForm((f) => ({ ...f, savedPaymentMethods: newCards }));
    setNewCard({ nickname: "", last4: "" });
    success("Card added (mock).");
  };

  const setDefaultCard = (id) => {
    setForm((f) => ({
      ...f,
      savedPaymentMethods: f.savedPaymentMethods.map((c) => ({ ...c, isDefault: c.id === id })),
    }));
  };

  const removeCard = (id) => {
    setForm((f) => {
      const next = f.savedPaymentMethods.filter((c) => c.id !== id);
      if (next.length && next.every((c) => !c.isDefault)) next[0].isDefault = true;
      return { ...f, savedPaymentMethods: next };
    });
  };

  const user = getCurrentUser();
  const role = user?.role ?? "Tourist";

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-slate-800">Account Settings</span>
          <div className="flex gap-4">
            <Link to="/dashboard" className="text-slate-600 hover:text-slate-800 text-sm">Dashboard</Link>
            <Link to="/payment" className="text-slate-600 hover:text-slate-800 text-sm">Payment</Link>
            <Link to="/invoice" className="text-slate-600 hover:text-slate-800 text-sm">Invoice</Link>
            <button type="button" onClick={() => { logout(); navigate("/login"); }} className="text-slate-600 hover:text-slate-800 text-sm">Logout</button>
          </div>
        </div>
      </nav>
      <div className="max-w-md mx-auto py-8 px-4">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Profile</h1>

          {/* Profile Picture */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-1">Profile Picture</label>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center text-slate-500 text-2xl shrink-0">
                {form.profilePicture ? (
                  <img src={form.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <span>?</span>
                )}
              </div>
              <div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePictureChange} className="hidden" />
                <button type="button" onClick={() => fileInputRef.current?.click()} className="text-sm text-slate-600 hover:text-slate-800 underline">
                  Upload photo
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Common */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
              <input type="text" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="+94 77 123 4567" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Language</label>
              <select value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
                {LANGUAGES.map((lang) => <option key={lang} value={lang}>{lang}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Current Address</label>
              <input type="text" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="123 Main Street, Colombo" />
            </div>

            {/* Tourist */}
            {role === "Tourist" && (
              <>
                <div className="pt-4 border-t border-slate-200">
                  <h2 className="text-sm font-semibold text-slate-700 mb-3">Tourist details</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">NIC / Passport Number <span className="text-amber-600">(required for payment)</span></label>
                      <input type="text" value={form.nicPassport} onChange={(e) => setForm((f) => ({ ...f, nicPassport: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="N123456789V or Passport No." />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Billing Address <span className="text-amber-600">(required for payment)</span></label>
                      <input type="text" value={form.billingAddress} onChange={(e) => setForm((f) => ({ ...f, billingAddress: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="Billing address for invoices" />
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <h2 className="text-sm font-semibold text-slate-700 mb-2">Saved Payment Methods (mock)</h2>
                  <ul className="space-y-2 mb-3">
                    {form.savedPaymentMethods.map((c) => (
                      <li key={c.id} className="flex items-center justify-between py-2 px-3 bg-slate-50 rounded-lg">
                        <span className="text-sm">{c.nickname} •••• {c.last4} {c.isDefault && <span className="text-xs text-slate-500">(default)</span>}</span>
                        <span className="flex gap-2">
                          {!c.isDefault && <button type="button" onClick={() => setDefaultCard(c.id)} className="text-xs text-slate-600 hover:underline">Set default</button>}
                          <button type="button" onClick={() => removeCard(c.id)} className="text-xs text-red-600 hover:underline">Remove</button>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2 flex-wrap">
                    <input type="text" value={newCard.nickname} onChange={(e) => setNewCard((c) => ({ ...c, nickname: e.target.value }))} placeholder="Card nickname" className="px-3 py-2 border border-slate-300 rounded-lg flex-1 min-w-[100px]" />
                    <input type="text" value={newCard.last4} onChange={(e) => setNewCard((c) => ({ ...c, last4: e.target.value.replace(/\D/g, "").slice(0, 4) }))} placeholder="Last 4 digits" maxLength={4} className="w-24 px-3 py-2 border border-slate-300 rounded-lg" />
                    <button type="button" onClick={addSavedCard} className="px-3 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 text-sm">Add card</button>
                  </div>
                </div>
              </>
            )}

            {/* Agent */}
            {role === "Agent" && (
              <div className="pt-4 border-t border-slate-200">
                <h2 className="text-sm font-semibold text-slate-700 mb-3">Agent details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">NIC Number</label>
                    <input type="text" value={form.nicPassport} onChange={(e) => setForm((f) => ({ ...f, nicPassport: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="NIC number" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Business / Company Name</label>
                    <input type="text" value={form.businessName} onChange={(e) => setForm((f) => ({ ...f, businessName: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Business Registration Number</label>
                    <input type="text" value={form.businessRegistrationNumber} onChange={(e) => setForm((f) => ({ ...f, businessRegistrationNumber: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Contact Email for Bookings</label>
                    <input type="email" value={form.contactEmailBookings} onChange={(e) => setForm((f) => ({ ...f, contactEmailBookings: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="bookings@company.com" />
                  </div>
                </div>
              </div>
            )}

            {/* Hotel Manager */}
            {role === "Hotel Manager" && (
              <div className="pt-4 border-t border-slate-200">
                <h2 className="text-sm font-semibold text-slate-700 mb-3">Hotel Manager details</h2>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">NIC Number</label>
                  <input type="text" value={form.nicPassport} onChange={(e) => setForm((f) => ({ ...f, nicPassport: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="NIC number" />
                </div>
              </div>
            )}

            {/* Admin */}
            {role === "Admin" && (
              <div className="pt-4 border-t border-slate-200">
                <h2 className="text-sm font-semibold text-slate-700 mb-3">Admin details</h2>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Employee ID / Admin Code</label>
                  <input type="text" value={form.employeeId} onChange={(e) => setForm((f) => ({ ...f, employeeId: e.target.value }))} className="w-full px-3 py-2 border border-slate-300 rounded-lg" placeholder="Optional" />
                </div>
              </div>
            )}

            <button type="submit" className="w-full py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition mt-4">
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
