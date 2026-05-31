import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Button from "./Button";
import {
  budgetOptions,
  projectTypeOptions,
  timeSlotOptions,
} from "../data/siteData";
import { submitLead, supportEmail } from "../utils/email";
import { useLeadModals } from "../context/LeadModalContext";

const initialConsultation = {
  name: "",
  email: "",
  projectType: projectTypeOptions[0],
  budget: budgetOptions[0],
  message: "",
  companyWebsite: "",
};

const initialBooking = {
  name: "",
  email: "",
  preferredDate: "",
  preferredTime: timeSlotOptions[0],
  requirements: "",
  companyWebsite: "",
};

function fieldClassName(hasError) {
  return `w-full rounded-2xl border px-4 py-3 outline-none transition placeholder:text-brand-text/35 bg-brand-background text-brand-text ${hasError ? "border-red-300 focus:border-red-400" : "border-brand-border focus:border-brand-primary/50"}`;
}

export default function LeadModal() {
  const { activeModal, closeModal } = useLeadModals();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState(initialConsultation);

  const mode = activeModal;

  useEffect(() => {
    if (!mode) {
      setFormData(initialConsultation);
      setLoading(false);
      setSubmitted(false);
      setError("");
      return;
    }

    setFormData(mode === "booking" ? initialBooking : initialConsultation);
    setLoading(false);
    setSubmitted(false);
    setError("");
  }, [mode]);

  const subject = useMemo(() => {
    if (mode === "booking") {
      return "Devotech Solutions Consultation Booking";
    }

    return "Devotech Solutions Get Started Inquiry";
  }, [mode]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    if (formData.companyWebsite) {
      return "Spam protection triggered.";
    }

    if (!formData.name || !formData.email) {
      return "Please complete the required fields.";
    }

    if (mode === "booking") {
      if (!formData.preferredDate || !formData.requirements) {
        return "Please share your preferred date and project requirements.";
      }
      return "";
    }

    if (!formData.message) {
      return "Please include a short project message.";
    }

    return "";
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError("");

    const endpoint = import.meta.env.VITE_LEAD_FORM_ENDPOINT;
    const isBooking = mode === "booking";
    const body = isBooking
      ? [
          `Name: ${formData.name}`,
          `Email: ${formData.email}`,
          `Preferred Date: ${formData.preferredDate}`,
          `Preferred Time: ${formData.preferredTime}`,
          "",
          "Project Requirements:",
          formData.requirements,
        ].join("\n")
      : [
          `Name: ${formData.name}`,
          `Email: ${formData.email}`,
          `Project Type: ${formData.projectType}`,
          `Budget: ${formData.budget}`,
          "",
          "Message:",
          formData.message,
        ].join("\n");

    try {
      await submitLead({ endpoint, subject, body, payload: formData });
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError.message || "Unable to submit the form right now.");
    } finally {
      setLoading(false);
    }
  };

  const title = mode === "booking" ? "Schedule a Consultation" : "Get Started";
  const intro =
    mode === "booking"
      ? "Reserve a consultation and share the project direction before we meet."
      : "Tell us what you want to build and we’ll open the conversation by email.";

  return (
    <AnimatePresence>
      {mode ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-text/35 px-4 py-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div
            className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-brand-border bg-brand-background shadow-[0_30px_90px_rgba(102,79,62,0.18)]"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-brand-border px-6 py-5 sm:px-8">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                  {mode === "booking" ? "Booking" : "Consultation"}
                </p>
                <h2 className="mt-2 font-serif text-3xl italic text-brand-text sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-7 text-brand-text/65">
                  {intro}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white/70 text-brand-text transition hover:bg-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="rounded-[1.6rem] border border-brand-border bg-white/75 p-8 text-center">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                    Success
                  </p>
                  <h3 className="mt-3 font-serif text-4xl italic text-brand-text">
                    Your message is ready
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-brand-text/70">
                    We’ve prepared an email to {supportEmail}. If your browser
                    supports email handoff, it will open in a new window.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button variant="secondary" onClick={closeModal}>
                      Close
                    </Button>
                    <Button href={`mailto:${supportEmail}`} variant="primary">
                      Email Us Again
                    </Button>
                  </div>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit}>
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

                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="space-y-2 text-sm text-brand-text/70">
                      <span>Name</span>
                      <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={fieldClassName(
                          Boolean(error && !formData.name),
                        )}
                        placeholder="Your name"
                      />
                    </label>
                    <label className="space-y-2 text-sm text-brand-text/70">
                      <span>Email</span>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={fieldClassName(
                          Boolean(error && !formData.email),
                        )}
                        placeholder="you@company.com"
                      />
                    </label>
                  </div>

                  {mode === "booking" ? (
                    <>
                      <div className="grid gap-5 md:grid-cols-2">
                        <label className="space-y-2 text-sm text-brand-text/70">
                          <span>Preferred Date</span>
                          <input
                            type="date"
                            name="preferredDate"
                            value={formData.preferredDate}
                            onChange={handleChange}
                            required
                            className={fieldClassName(
                              Boolean(error && !formData.preferredDate),
                            )}
                          />
                        </label>
                        <label className="space-y-2 text-sm text-brand-text/70">
                          <span>Preferred Time</span>
                          <select
                            name="preferredTime"
                            value={formData.preferredTime}
                            onChange={handleChange}
                            className={fieldClassName(false)}
                          >
                            {timeSlotOptions.map((timeSlot) => (
                              <option
                                key={timeSlot}
                                value={timeSlot}
                                className="bg-[#faf5ee] text-brand-text"
                              >
                                {timeSlot}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <label className="space-y-2 text-sm text-brand-text/70">
                        <span>Project Requirements</span>
                        <textarea
                          name="requirements"
                          value={formData.requirements}
                          onChange={handleChange}
                          required
                          rows="6"
                          className={fieldClassName(
                            Boolean(error && !formData.requirements),
                          )}
                          placeholder="Share the goals, scope, and priorities for the consultation."
                        />
                      </label>
                    </>
                  ) : (
                    <>
                      <div className="grid gap-5 md:grid-cols-2">
                        <label className="space-y-2 text-sm text-brand-text/70">
                          <span>Project Type</span>
                          <select
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            className={fieldClassName(false)}
                          >
                            {projectTypeOptions.map((projectType) => (
                              <option
                                key={projectType}
                                value={projectType}
                                className="bg-[#faf5ee] text-brand-text"
                              >
                                {projectType}
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="space-y-2 text-sm text-brand-text/70">
                          <span>Budget</span>
                          <select
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className={fieldClassName(false)}
                          >
                            {budgetOptions.map((budget) => (
                              <option
                                key={budget}
                                value={budget}
                                className="bg-[#faf5ee] text-brand-text"
                              >
                                {budget}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <label className="space-y-2 text-sm text-brand-text/70">
                        <span>Message</span>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows="6"
                          className={fieldClassName(
                            Boolean(error && !formData.message),
                          )}
                          placeholder="Tell us about your project goals, timeline, or current challenges."
                        />
                      </label>
                    </>
                  )}

                  {error ? (
                    <p className="text-sm text-red-600">{error}</p>
                  ) : null}

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <Button
                      type="submit"
                      size="lg"
                      className="sm:min-w-52"
                      ariaLabel="Submit consultation request"
                    >
                      {loading
                        ? "Sending..."
                        : mode === "booking"
                          ? "Confirm Booking"
                          : "Submit Request"}
                    </Button>
                    <p className="text-sm text-brand-text/55">
                      Email-first contact routed to {supportEmail}
                    </p>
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
