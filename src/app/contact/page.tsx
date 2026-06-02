"use client";
export const dynamic = "force-dynamic";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Mail, Clock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { staggerContainer, staggerItem } from "@/lib/utils";
import { toast } from "sonner";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

const BUDGET_OPTIONS = ["< $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000 – $20,000", "$20,000+"];
const SERVICE_OPTIONS = ["Brand Identity", "UI/UX Design", "Web Development", "Digital Strategy", "Other"];

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", company: "", service: "", budget: "", subject: "", message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await addDoc(collection(db, "contactLeads"), {
        ...form,
        status: "new",
        createdAt: serverTimestamp(),
      });
      setDone(true);
      toast.success("Message sent! I'll get back to you within 24 hours.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />

      <section className="pt-36 pb-24 px-6 max-w-7xl mx-auto lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2"
          >
            <motion.p variants={staggerItem} className="text-orange-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">Let's Talk</motion.p>
            <motion.h1 variants={staggerItem} className="font-display font-bold text-white text-4xl md:text-5xl leading-tight mb-5">
              Start Your<br />
              <span className="text-gradient">Dream Project</span>
            </motion.h1>
            <motion.p variants={staggerItem} className="text-white/45 text-[15px] leading-relaxed mb-10">
              Ready to bring your brand vision to life? Fill out the form and I&apos;ll get back to you within 24 hours with a tailored proposal.
            </motion.p>

            {[
              { icon: Mail, label: "Email", value: "hello@alexrivera.design" },
              { icon: MapPin, label: "Location", value: "Available Globally" },
              { icon: Clock, label: "Response", value: "Within 24 hours" },
            ].map(({ icon: Icon, label, value }) => (
              <motion.div key={label} variants={staggerItem} className="flex items-center gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-orange-400" />
                </div>
                <div>
                  <p className="text-white/30 text-xs">{label}</p>
                  <p className="text-white text-sm font-medium">{value}</p>
                </div>
              </motion.div>
            ))}

            <motion.div variants={staggerItem} className="mt-10 glass rounded-2xl p-6 border border-white/07">
              <div className="badge-available mb-3">Available for New Projects</div>
              <p className="text-white/40 text-sm leading-relaxed">
                Currently accepting new clients for Q1 2025. Limited spots available — reach out early to secure yours.
              </p>
            </motion.div>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            {done ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center py-16">
                  <div className="w-20 h-20 rounded-full bg-orange-500/15 border border-orange-500/30 flex items-center justify-center mx-auto mb-6 glow-orange-sm">
                    <span className="text-3xl">✓</span>
                  </div>
                  <h2 className="font-display font-bold text-white text-2xl mb-3">Message Sent!</h2>
                  <p className="text-white/45 text-[15px]">I&apos;ll get back to you within 24 hours with a personalised response.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 border border-white/07 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/40 text-xs font-medium block mb-2">Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Alex Smith" className="form-input" required />
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-medium block mb-2">Email Address *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="alex@company.com" className="form-input" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/40 text-xs font-medium block mb-2">Company</label>
                    <input name="company" value={form.company} onChange={handleChange} placeholder="Your company" className="form-input" />
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-medium block mb-2">Service Needed</label>
                    <select name="service" value={form.service} onChange={handleChange} className="form-input">
                      <option value="">Select a service</option>
                      {SERVICE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/40 text-xs font-medium block mb-2">Budget Range</label>
                    <select name="budget" value={form.budget} onChange={handleChange} className="form-input">
                      <option value="">Select budget</option>
                      {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-medium block mb-2">Subject *</label>
                    <input name="subject" value={form.subject} onChange={handleChange} placeholder="Project brief" className="form-input" required />
                  </div>
                </div>

                <div>
                  <label className="text-white/40 text-xs font-medium block mb-2">Message *</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project, goals, and timeline…"
                    rows={6} className="form-input resize-none" required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-orange w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-white/20 text-xs text-center">
                  By submitting, you agree to our Privacy Policy. No spam — ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
