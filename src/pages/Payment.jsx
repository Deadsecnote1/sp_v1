import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";
import { getCurrentUser, setCurrentUser, isProfileCompleteForPayment } from "../lib/auth";

export default function Payment() {
  const navigate = useNavigate();
  const { success } = useNotification();
  const [form, setForm] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [useSavedCardId, setUseSavedCardId] = useState(null);
  const [saveThisCard, setSaveThisCard] = useState(false);

  const user = getCurrentUser();
  if (!user) {
    navigate("/login");
    return null;
  }

  const profileComplete = isProfileCompleteForPayment(user);
  const savedCards = Array.isArray(user.savedPaymentMethods) ? user.savedPaymentMethods : [];
  const selectedSavedCard = savedCards.find((c) => c.id === useSavedCardId);

  const validate = () => {
    if (selectedSavedCard) return true;
    const e = {};
    const digitsOnly = form.cardNumber.replace(/\s/g, "");
    if (digitsOnly.length !== 16) e.cardNumber = "Card number must be 16 digits";
    if (!/^\d{16}$/.test(digitsOnly)) e.cardNumber = e.cardNumber || "Card number must contain only digits";
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) e.expiry = "Use MM/YY";
    if (!/^\d{3,4}$/.test(form.cvv)) e.cvv = "CVV must be 3 or 4 digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (saveThisCard && !selectedSavedCard && form.cardNumber.replace(/\s/g, "").length === 16) {
        const last4 = form.cardNumber.replace(/\s/g, "").slice(-4);
        const cards = [...savedCards, { id: Date.now(), nickname: `Card ${last4}`, last4, isDefault: savedCards.length === 0 }];
        setCurrentUser({ ...user, savedPaymentMethods: cards });
      }
      success("Payment successful!");
      navigate("/invoice");
    }, 1500);
  };

  const formatCardNumber = (v) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-slate-800">Payment</span>
          <div className="flex gap-4">
            <Link to="/dashboard" className="text-slate-600 hover:text-slate-800 text-sm">Dashboard</Link>
            <Link to="/profile" className="text-slate-600 hover:text-slate-800 text-sm">Profile</Link>
            <Link to="/invoice" className="text-slate-600 hover:text-slate-800 text-sm">Invoice</Link>
          </div>
        </div>
      </nav>
      <div className="max-w-md mx-auto py-8 px-4">
        {user.role === "Tourist" && !profileComplete && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
            <p className="text-amber-800 font-medium mb-1">Complete your profile to make a payment</p>
            <p className="text-amber-700 text-sm mb-3">Please fill in <strong>NIC/Passport Number</strong> and <strong>Billing Address</strong> in your Profile first.</p>
            <Link to="/profile" className="inline-block px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 text-sm font-medium">
              Go to Profile
            </Link>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Payment</h1>

          {user.role === "Tourist" && !profileComplete ? (
            <p className="text-slate-500">Payment form is available after you complete the required profile fields above.</p>
          ) : (
            <form onSubmit={handlePay} className="space-y-4">
              {user.role === "Tourist" && savedCards.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Use saved card</label>
                  <select
                    value={useSavedCardId ?? ""}
                    onChange={(e) => setUseSavedCardId(e.target.value ? Number(e.target.value) : null)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="">Pay with new card</option>
                    {savedCards.map((c) => (
                      <option key={c.id} value={c.id}>{c.nickname} •••• {c.last4} {c.isDefault ? "(default)" : ""}</option>
                    ))}
                  </select>
                </div>
              )}

              {!selectedSavedCard && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={form.cardNumber}
                      onChange={(e) => setForm((f) => ({ ...f, cardNumber: formatCardNumber(e.target.value) }))}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      className={`w-full px-3 py-2 border rounded-lg ${errors.cardNumber ? "border-red-500" : "border-slate-300"}`}
                    />
                    {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={form.expiry}
                        onChange={(e) => setForm((f) => ({ ...f, expiry: e.target.value }))}
                        placeholder="12/28"
                        maxLength={5}
                        className={`w-full px-3 py-2 border rounded-lg ${errors.expiry ? "border-red-500" : "border-slate-300"}`}
                      />
                      {errors.expiry && <p className="text-red-500 text-sm mt-1">{errors.expiry}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">CVV</label>
                      <input
                        type="password"
                        value={form.cvv}
                        onChange={(e) => setForm((f) => ({ ...f, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                        placeholder="123"
                        maxLength={4}
                        className={`w-full px-3 py-2 border rounded-lg ${errors.cvv ? "border-red-500" : "border-slate-300"}`}
                      />
                      {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
                    </div>
                  </div>
                  {user.role === "Tourist" && (
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={saveThisCard} onChange={(e) => setSaveThisCard(e.target.checked)} className="rounded border-slate-300" />
                      <span className="text-sm text-slate-700">Save this card for future use (mock)</span>
                    </label>
                  )}
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing…
                  </>
                ) : selectedSavedCard ? (
                  `Pay with ${selectedSavedCard.nickname} •••• ${selectedSavedCard.last4}`
                ) : (
                  "Pay Now"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
