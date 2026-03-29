import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_c0reiwh";
const TEMPLATE_ID = "template_m8wwmgc";
const PUBLIC_KEY = "qjod7h1VxgxeYN8kt";

const initialState = {
  name: "",
  email: "",
  phone: "",
  location: "",
  message: "",
};

export default function QuerySection() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "loading", message: "Sending your query..." });

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });
      setStatus({ type: "success", message: "Thanks! We will get back to you shortly." });
      setFormData(initialState);
    } catch (error) {
      setStatus({ type: "error", message: "Something went wrong. Please try again." });
    }
  };

  return (
    <section
      id="query"
      className="relative w-full overflow-hidden bg-[#F8F2E7] py-16 sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-16 top-8 h-56 w-56 rounded-full bg-[#FFE0C2] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#FFD0C9] opacity-60 blur-[90px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8"
      >
        <div className="flex flex-col justify-center">
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-red-600">
            Ask a Query
          </span>
          <h2 className="mt-4 text-3xl font-black text-black sm:text-4xl">
            Tell us what you need, we will take it from there.
          </h2>
          <p className="mt-4 text-base text-gray-700 sm:text-lg">
            Share your details and message. Our team will reply with availability, pricing, and
            financing help.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold text-black">
            <span className="rounded-full border border-black/10 bg-white px-4 py-2">
              Quick response
            </span>
            <span className="rounded-full border border-black/10 bg-white px-4 py-2">
              Personalized support
            </span>
            <span className="rounded-full border border-black/10 bg-white px-4 py-2">
              Secure handling
            </span>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="rounded-2xl border border-black/10 bg-white p-6 shadow-xl sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-semibold text-black">
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className="rounded-lg border border-black/10 bg-[#FCFBF4] px-4 py-3 text-base text-black outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-black">
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@email.com"
                required
                className="rounded-lg border border-black/10 bg-[#FCFBF4] px-4 py-3 text-base text-black outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-black">
              Phone
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 90000 00000"
                className="rounded-lg border border-black/10 bg-[#FCFBF4] px-4 py-3 text-base text-black outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-black">
              Location
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="City / Area"
                className="rounded-lg border border-black/10 bg-[#FCFBF4] px-4 py-3 text-base text-black outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
              />
            </label>
          </div>

          <label className="mt-5 flex flex-col gap-2 text-sm font-semibold text-black">
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us which bike, budget, or finance plan you need..."
              rows={4}
              required
              className="resize-none rounded-lg border border-black/10 bg-[#FCFBF4] px-4 py-3 text-base text-black outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </label>

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="mt-6 w-full rounded-lg bg-black px-6 py-3 text-base font-bold text-white shadow-lg transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status.type === "loading" ? "Sending..." : "Send Query"}
          </button>

          {status.type !== "idle" && (
            <p
              className={`mt-4 text-sm font-semibold ${
                status.type === "success" ? "text-green-600" : "text-red-600"
              }`}
            >
              {status.message}
            </p>
          )}
        </form>
      </motion.div>
    </section>
  );
}
