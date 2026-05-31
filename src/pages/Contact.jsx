import { useState } from "react";
import { Mail, Send } from "lucide-react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import Button from "../components/Button";
import {
  budgetOptions,
  contactDetails,
  serviceOptions,
} from "../data/siteData";
import { submitLead } from "../utils/email";

const initialFormState = {
  name: "",
  email: "",
  company: "",
  service: serviceOptions[0],
  budget: budgetOptions[0],
  message: "",
  website: "",
};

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

    const subject = "New inquiry from Devotech Solutions website";
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company}`,
      `Service Required: ${formData.service}`,
      `Budget Range: ${formData.budget}`,
      "",
      "Project Details:",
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
        description="Contact Devotech Solutions by email to discuss web development, UI/UX design, and premium digital product work."
        keywords="contact Devotech Solutions, email contact, editorial web design"
      />

      <section className="py-14 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-6">
              <span className="section-label">Contact</span>
              <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-brand-text sm:text-6xl lg:text-[5.2rem]">
                Let’s discuss your next digital product
              </h1>
              <p className="max-w-2xl text-base leading-8 text-brand-text/70 sm:text-lg">
                Reach out for a website, web app, or UI/UX design engagement. We
                respond through email within 24 hours.
              </p>
            </div>
            <div className="rounded-full border border-brand-border bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand-text/55">
              Email-first communication
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 lg:pb-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="rounded-[2rem] border border-brand-border bg-white/70 p-6 shadow-sm sm:p-8 lg:p-10">
              <SectionHeading
                eyebrow="Send a Message"
                title={
                  <>
                    Tell us what you want to{" "}
                    <span className="editorial-heading">build</span>
                  </>
                }
                description="Fill out the form with enough detail to help us frame the next conversation and suggest the right path forward."
              />

              <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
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

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-brand-text/70">
                    <span>Full Name</span>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-brand-border bg-brand-background px-4 py-3 text-brand-text outline-none transition placeholder:text-brand-text/35 focus:border-brand-primary/50"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-brand-text/70">
                    <span>Email Address</span>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-brand-border bg-brand-background px-4 py-3 text-brand-text outline-none transition placeholder:text-brand-text/35 focus:border-brand-primary/50"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-brand-text/70">
                    <span>Company Name</span>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-brand-border bg-brand-background px-4 py-3 text-brand-text outline-none transition placeholder:text-brand-text/35 focus:border-brand-primary/50"
                      placeholder="Company or brand"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-brand-text/70">
                    <span>Service Required</span>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-brand-border bg-brand-background px-4 py-3 text-brand-text outline-none transition focus:border-brand-primary/50"
                    >
                      {serviceOptions.map((service) => (
                        <option
                          key={service}
                          value={service}
                          className="bg-[#faf5ee] text-brand-text"
                        >
                          {service}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="space-y-2 text-sm text-brand-text/70">
                  <span>Budget Range</span>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-brand-border bg-brand-background px-4 py-3 text-brand-text outline-none transition focus:border-brand-primary/50"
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
                <label className="space-y-2 text-sm text-brand-text/70">
                  <span>Project Details / Message</span>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="7"
                    className="w-full rounded-2xl border border-brand-border bg-brand-background px-4 py-3 text-brand-text outline-none transition placeholder:text-brand-text/35 focus:border-brand-primary/50"
                    placeholder="Tell us about your project goals, timeline, or current challenges."
                  />
                </label>
                {error ? <p className="text-sm text-red-600">{error}</p> : null}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button
                    type="submit"
                    size="lg"
                    className="sm:min-w-48"
                    ariaLabel="Send inquiry by email"
                  >
                    <Send className="h-4 w-4" />
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                  {success ? (
                    <p className="text-sm text-brand-primary">
                      Your inquiry has been prepared for {contactDetails.email}.
                    </p>
                  ) : (
                    <p className="text-sm text-brand-text/55">
                      This email-first form is ready for integration with your
                      preferred provider or backend.
                    </p>
                  )}
                </div>
              </form>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-brand-border bg-white/70 p-6 shadow-sm sm:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-brand-primary">
                  Email Support
                </p>
                <h2 className="mt-3 font-serif text-4xl italic text-brand-text">
                  We respond within 24 hours
                </h2>
                <div className="mt-6 space-y-4 text-sm text-brand-text/70">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="flex items-start gap-3 transition hover:text-brand-primary"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />
                    <span>{contactDetails.email}</span>
                  </a>
                  <p className="text-sm leading-7 text-brand-text/60">
                    All inquiries are handled through email only. No phone
                    numbers, calls, or WhatsApp links are used on this site.
                  </p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-brand-border bg-[#f4e6d6] p-6 shadow-sm sm:p-8">
                <h2 className="font-serif text-4xl italic text-brand-text">
                  Next step
                </h2>
                <p className="mt-4 text-sm leading-7 text-brand-text/70">
                  Once you send your message, we will review the requirements
                  and reply by email with the recommended next step.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
