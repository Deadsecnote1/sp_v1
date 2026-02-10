import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import { getCurrentUser } from "../lib/auth";
import { lastTransaction } from "../constants";

export default function Invoice() {
  const navigate = useNavigate();
  const receiptRef = useRef(null);

  const user = getCurrentUser();
  if (!user) {
    navigate("/login");
    return null;
  }

  const downloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;

    doc.setFontSize(18);
    doc.text("Payment Receipt", pageWidth / 2, y, { align: "center" });
    y += 15;

    doc.setFontSize(10);
    doc.text(`Transaction ID: ${lastTransaction.id}`, 20, y);
    y += 7;
    doc.text(`Amount: ${lastTransaction.amount}`, 20, y);
    y += 7;
    doc.text(`Date: ${lastTransaction.date}`, 20, y);
    y += 7;
    doc.text(`Status: ${lastTransaction.status}`, 20, y);
    y += 15;
    doc.text(`Customer: ${user.name || user.email}`, 20, y);

    doc.save(`receipt-${lastTransaction.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <span className="font-semibold text-slate-800">Invoice & Receipt</span>
          <div className="flex gap-4">
            <Link to="/dashboard" className="text-slate-600 hover:text-slate-800 text-sm">Dashboard</Link>
            <Link to="/profile" className="text-slate-600 hover:text-slate-800 text-sm">Profile</Link>
            <Link to="/payment" className="text-slate-600 hover:text-slate-800 text-sm">Payment</Link>
          </div>
        </div>
      </nav>
      <div className="max-w-lg mx-auto py-8 px-4">
        <div ref={receiptRef} className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">Payment Receipt</h1>
          <div className="space-y-3 text-slate-700">
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Transaction ID</span>
              <span className="font-medium">{lastTransaction.id}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Amount</span>
              <span className="font-medium">{lastTransaction.amount}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Date</span>
              <span className="font-medium">{lastTransaction.date}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Status</span>
              <span className="font-medium text-green-600">{lastTransaction.status}</span>
            </div>
          </div>
          <p className="mt-6 text-center text-slate-500 text-sm">
            Thank you for your payment.
          </p>
          <button
            type="button"
            onClick={downloadPDF}
            className="w-full mt-6 py-2.5 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition"
          >
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
