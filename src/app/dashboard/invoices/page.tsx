"use client";
export const dynamic = "force-dynamic";

import { motion } from "framer-motion";
import { FileText, ExternalLink, Download } from "lucide-react";
import Link from "next/link";

const MOCK_INVOICES = [
  { id: "INV-001", date: "2024-12-01", amount: 4990, status: "paid", plan: "Professional Plan" },
  { id: "INV-002", date: "2024-11-01", amount: 4990, status: "paid", plan: "Professional Plan" },
  { id: "INV-003", date: "2024-10-01", amount: 4990, status: "paid", plan: "Professional Plan" },
];

const statusColor: Record<string, string> = {
  paid: "text-green-400 bg-green-400/10 border-green-400/20",
  open: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  void: "text-red-400 bg-red-400/10 border-red-400/20",
};

export default function InvoicesPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <h1 className="font-display font-bold text-white text-2xl mb-8">Invoices</h1>

      {MOCK_INVOICES.length === 0 ? (
        <div className="glass rounded-2xl p-10 border border-white/07 text-center">
          <FileText size={36} className="text-white/20 mx-auto mb-4" />
          <p className="text-white/35 text-sm">No invoices yet</p>
        </div>
      ) : (
        <div className="glass rounded-2xl border border-white/07 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/07">
                <th className="text-left text-xs text-white/30 uppercase tracking-widest px-6 py-4">Invoice</th>
                <th className="text-left text-xs text-white/30 uppercase tracking-widest px-4 py-4">Plan</th>
                <th className="text-left text-xs text-white/30 uppercase tracking-widest px-4 py-4">Date</th>
                <th className="text-left text-xs text-white/30 uppercase tracking-widest px-4 py-4">Amount</th>
                <th className="text-left text-xs text-white/30 uppercase tracking-widest px-4 py-4">Status</th>
                <th className="px-4 py-4" />
              </tr>
            </thead>
            <tbody>
              {MOCK_INVOICES.map((inv, i) => (
                <tr key={inv.id} className="border-b border-white/04 hover:bg-white/02 transition-colors">
                  <td className="px-6 py-4 text-white text-sm font-mono">{inv.id}</td>
                  <td className="px-4 py-4 text-white/55 text-sm">{inv.plan}</td>
                  <td className="px-4 py-4 text-white/55 text-sm">{inv.date}</td>
                  <td className="px-4 py-4 text-white text-sm font-semibold">${inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-4">
                    <span className={`text-[11px] font-medium px-2.5 py-1 rounded-full border capitalize ${statusColor[inv.status]}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <button className="text-white/30 hover:text-white transition-colors">
                        <Download size={13} />
                      </button>
                      <button className="text-white/30 hover:text-white transition-colors">
                        <ExternalLink size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-white/25 text-xs text-center mt-6">
        Need help with billing?{" "}
        <Link href="/dashboard/support" className="text-orange-400 hover:text-orange-300 transition-colors">Contact support</Link>
      </p>
    </motion.div>
  );
}
