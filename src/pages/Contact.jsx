import { useState } from "react";
import { Mail, Send } from "lucide-react";
import Container from "../components/Container";
import Seo from "../components/Seo";
import Button from "../components/Button";
import { contactDetails, inquiryOptions } from "../data/siteData";
import { submitLead } from "../utils/email";

const initialFormState = {
  name: "",
  email: "",
  company: "",
  interest: inquiryOptions[0],
  message: "",
  website: "",
};

const inputClass =
  "w-full rounded-lg border border-brand-border bg-brand-background px-3.5 py-2.5 text-sm text-brand-navy outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:bg-white focus:ring-2 focus:ring-brand-primary/15";

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    if (formData.website) {
      return "Spam protection triggered.";
    }
    if (
      !formData.name ||
      !formData.email ||
      !formData.company ||
      !formData.message
    ) {
      return "Please fill in the required fields.";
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

    const subject = `New Inquiry (${formData.interest}) from ${formData.company}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company}`,
      `Area of Interest: ${formData.interest}`,
      "",
      "Message:",
      formData.message,
    ].join("\n");

    try {
      await submitLead({
        endpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT,
        subject,
        body,
        payload: formData,
      });
      setSuccess(true);
      setFormData(initialFormState);
    } catch (submitError) {
      setError(submitError.message || "Unable to submit the form right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Contact DevoTech Solutions to request a demo for VASTRON or TWISTRA, or discuss custom manufacturing software."
      />

      <section className="border-b border-brand-border bg-white py-14 lg:py-20">
        <Container>
          <span className="section-eyebrow">Contact Us</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl">
            Let&apos;s Build Something That Moves Your Business Forward.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-text-secondary sm:text-lg">
            Have a manufacturing business that needs a smarter digital solution?
            Let&apos;s discuss how DevoTech Solutions can help.
          </p>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-card sm:p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-brand-navy">
                Request a Demo or Send an Inquiry
              </h2>
              <p className="mt-2 text-sm text-brand-text-secondary">
                Fill out the form below and our team will respond by email.
              </p>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  autoComplete="off"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-5 sm:grid-cols-2">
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

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block space-y-1.5 text-xs font-semibold text-brand-navy">
                    <span>Company *</span>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="Company or manufacturing unit"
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
                    rows="5"
                    className={inputClass}
                    placeholder="Tell us about your operations, VASTRON/TWISTRA demo request, or custom software requirements."
                  />
                </label>

                {error ? (
                  <p className="text-xs font-medium text-red-600">{error}</p>
                ) : null}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button type="submit" size="lg" disabled={loading}>
                    <Send className="h-4 w-4" />
                    {loading ? "Sending..." : "Get in Touch"}
                  </Button>
                  {success ? (
                    <p className="text-sm font-medium text-brand-primary">
                      Your inquiry has been prepared for {contactDetails.email}.
                    </p>
                  ) : null}
                </div>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-brand-border bg-brand-navy p-8 text-white shadow-card">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  Direct Communication
                </p>
                <h2 className="mt-3 text-2xl font-bold">
                  Email DevoTech Solutions
                </h2>
                <div className="mt-6 space-y-4 text-sm text-slate-300">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="inline-flex items-center gap-3 font-semibold text-white transition hover:text-brand-accent"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-brand-accent">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>{contactDetails.email}</span>
                  </a>
                  <p className="leading-relaxed text-slate-400">
                    All demo requests for VASTRON and TWISTRA, as well as custom
                    manufacturing software inquiries, are handled directly via
                    email.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
