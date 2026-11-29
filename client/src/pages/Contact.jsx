import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { api } from "../services/api";
import { Words, Magnetic, Reveal } from "../components/ui";
import useApi from "../hooks/useApi";

const CATEGORIES = [
  "Software development employment",
  "Freelance and technical collaboration",
  "Coaching",
  "Business and product collaboration",
  "Other",
];

const matchCategory = (topic) => {
  const value = (topic || "").toLowerCase();
  if (!value) return CATEGORIES[0];
  if (value.includes("coach") || value.includes("training")) return "Coaching";
  if (value.includes("freelance") || value.includes("technical")) {
    return "Freelance and technical collaboration";
  }
  if (value.includes("business") || value.includes("product")) {
    return "Business and product collaboration";
  }
  if (value.includes("software") || value.includes("developer") || value.includes("employment")) {
    return "Software development employment";
  }
  return CATEGORIES[4];
};

export default function Contact() {
  const [searchParams] = useSearchParams();
  const profile = useApi(() => api.profile.get(), []);
  const [status, setStatus] = useState({ ok: false, message: "" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { category: matchCategory(searchParams.get("topic")) },
  });

  const onSubmit = async (values) => {
    setStatus({ ok: false, message: "" });
    try {
      await api.contact(values);
      reset({ category: values.category });
      setStatus({ ok: true, message: "Message sent. I’ll reply by email." });
    } catch (error) {
      setStatus({ ok: false, message: error.message || "Message could not be sent. Please try again." });
    }
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span role="alert" className="text-sm text-red-600">
        {errors[name].message}
      </span>
    ) : null;

  return (
    <div className="wrap pb-16 pt-40">
      <Helmet>
        <title>Contact</title>
        <meta name="description" content="Contact Mohd. Zahid Shaikh about software roles, freelance work, coaching or collaboration." />
      </Helmet>

      <Words text="Let’s talk." className="h-hero" />
      <Reveal d={0.35}>
        <p className="lead mb-8 mt-6">
          Choose the type of enquiry so I can understand the context before
          replying.
        </p>

        <div className="mb-10">
          {profile.data?.email && (
            <p>
              <a className="font-bold underline" href={`mailto:${profile.data.email}`}>
                {profile.data.email}
              </a>
            </p>
          )}
          {(profile.data?.socials || []).filter((item) => item.url).map((item) => (
            <a
              key={item.label}
              className="tag"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.label}
            </a>
          ))}
          {profile.error && (
            <p className="mt-2 text-sm" style={{ color: "var(--mut)" }}>
              Contact details could not be loaded. The enquiry form is still available.
            </p>
          )}
        </div>
      </Reveal>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="grid max-w-[560px] gap-3"
      >
        <label htmlFor="contact-name" className="text-sm font-bold">Name</label>
        <input
          id="contact-name"
          className="field"
          autoComplete="name"
          placeholder="Your name"
          {...register("name", { required: "Name is required.", maxLength: { value: 100, message: "Name is too long." } })}
        />
        {fieldError("name")}

        <label htmlFor="contact-email" className="text-sm font-bold">Email</label>
        <input
          id="contact-email"
          className="field"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email", {
            required: "Email is required.",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email." },
          })}
        />
        {fieldError("email")}

        <label htmlFor="contact-category" className="text-sm font-bold">Enquiry type</label>
        <select id="contact-category" className="field" {...register("category")}>
          {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
        </select>

        <label htmlFor="contact-subject" className="text-sm font-bold">Subject</label>
        <input
          id="contact-subject"
          className="field"
          placeholder="What is this about?"
          {...register("subject", { required: "Subject is required.", maxLength: { value: 150, message: "Subject is too long." } })}
        />
        {fieldError("subject")}

        <label htmlFor="contact-message" className="text-sm font-bold">Message</label>
        <textarea
          id="contact-message"
          className="field"
          rows={6}
          placeholder="Add the relevant details…"
          {...register("message", {
            required: "Message is required.",
            minLength: { value: 10, message: "Message must be at least 10 characters." },
            maxLength: { value: 3000, message: "Message is too long." },
          })}
        />
        {fieldError("message")}

        <input
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          {...register("website")}
        />

        <div className="mt-2">
          <Magnetic>
            <button className="btn disabled:opacity-60" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send message"}
            </button>
          </Magnetic>
        </div>
        <p
          role="status"
          aria-live="polite"
          className={status.ok ? "" : "text-red-600"}
        >
          {status.message}
        </p>
      </form>
    </div>
  );
}
