import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send, CheckCircle2 } from "lucide-react";
import Button from "./Button";
import { inquiryOptions } from "../data/siteData";
import { submitLead, supportEmail } from "../utils/email";
import { useLeadModals } from "../context/LeadModalContext";

const inputClass =
  "w-full rounded-lg border border-brand-border bg-slate-50/70 px-3.5 py-2.5 text-sm text-brand-navy outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/15";

const quickChips = [
  { label: "VASTRON Demo", value: "VASTRON – Textile Manufacturing Software" },
  { label: "TWISTRA Demo", value: "TWISTRA – TFO Job Work Software" },
  { label: "Custom Software", value: "Custom Manufacturing Software" },
];

export default function LeadModal() {
  const { activeModal, selectedProduct, closeModal } = useLeadModals();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    interest: selectedProduct || inquiryOptions[0],
    message: "",
    companyWebsite: "",
  });

  useEffect(() => {
    if (activeModal) {
      setFormData({
        name: "",
        email: "",
        company: "",
        interest: selectedProduct || inquiryOptions[0],
        message: "",
        companyWebsite: "",
      });
      setLoading(false);
      setSubmitted(false);
      setError("");
    }
  }, [activeModal, selectedProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formData.companyWebsite) {
      setError("Spam protection triggered.");
      return;
    }
    if (!formData.name || !formData.email || !formData.company || !formData.message) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    const subject = `Demo Request: ${formData.interest} (${formData.company})`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company}`,
      `Product / Area of Interest: ${formData.interest}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    try {
      await submitLead({
        endpoint: import.meta.env.VITE_LEAD_FORM_ENDPOINT,
        subject,
        body,
        payload: formData,
      });
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError.message || "Unable to submit the form right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {activeModal ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-navy/65 px-4 py-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-brand-border bg-white shadow-elevated"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-brand-border bg-brand-navy px-6 py-5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                  Request a Demo
                </p>
                <h2 className="mt-1 text-xl font-bold">
                  Connect with DevoTech Solutions
                </h2>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-300 transition hover:bg-slate-700 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-brand-primary" />
                  <h3 className="mt-3 text-xl font-bold text-brand-navy">
                    Demo Request Prepared
                  </h3>
                  <p className="mt-2 text-sm text-brand-text-secondary">
                    Your inquiry has been prepared for{" "}
                    <span className="font-semibold text-brand-navy">
                      {supportEmail}
                    </span>
                    .
                  </p>
                  <div className="mt-6 flex justify-center gap-3">
                    <Button variant="secondary" onClick={closeModal}>
                      Close
                    </Button>
                    <Button href={`mailto:${supportEmail}`} variant="primary">
                      Open Email Client
                    </Button>
                  </div>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <input
                    type="text"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Quick Topic Chips */}
                  <div>
                    <span className="block text-xs font-semibold text-brand-navy mb-2">
                      Quick Select Topic
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {quickChips.map((chip) => {
                        const active = formData.interest === chip.value;
                        return (
                          <button
                            key={chip.label}
                            type="button"
                            onClick={() =>
                              setFormData((curr) => ({
                                ...curr,
                                interest: chip.value,
                              }))
                            }
                            className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                              active
                                ? "bg-brand-primary text-white shadow-sm"
                                : "border border-brand-border bg-slate-50 text-slate-600 hover:border-brand-primary/40 hover:text-brand-navy"
                            }`}
                          >
                            {chip.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                      <span>Name *</span>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="Your name"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                      <span>Email *</span>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                      <span>Company *</span>
                      <input
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className={inputClass}
                        placeholder="Manufacturing unit / company"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                      <span>Product / Solution</span>
                      <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {inquiryOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                    <span>Message *</span>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="3"
                      className={inputClass}
                      placeholder="Share your operational requirements or what you would like to see in a demo."
                    />
                  </label>

                  {error ? <p className="text-xs font-medium text-red-600">{error}</p> : null}

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <Button type="submit" size="md" disabled={loading}>
                      <Send className="h-4 w-4" />
                      {loading ? "Preparing..." : "Request a Demo"}
                    </Button>
                    <span className="text-xs text-slate-500">
                      Directed to {supportEmail}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
