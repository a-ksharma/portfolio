"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [localTime, setLocalTime] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const validate = () => {
    let tempErrors = { name: "", email: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required.";
      isValid = false;
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid.";
      isValid = false;
    }
    if (!formData.message.trim()) {
      tempErrors.message = "Message is required.";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSuccess(true);
      setStatusMessage("Opening system mail client...");
      
      const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${formData.name}`
      )}&body=${encodeURIComponent(
        `Hi Ayush,\n\n${formData.message}\n\nBest Regards,\n${formData.name}\nEmail: ${formData.email}`
      )}`;
      
      setTimeout(() => {
        window.location.href = mailtoLink;
        setStatusMessage("Mail client opened. Thank you for connecting!");
      }, 800);
    }
  };

  // Determine wake status based on IST hour (between 9 AM and 11 PM)
  const getWakeStatus = () => {
    const hours = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false });
    const currentHour = parseInt(hours, 10);
    if (currentHour >= 9 && currentHour < 23) {
      return { status: "Active", text: "I am probably online and coding.", color: "bg-emerald-500" };
    }
    return { status: "Offline", text: "I might be asleep, but my automated agents are active.", color: "bg-amber-500" };
  };

  const currentStatus = getWakeStatus();

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Contact
          </h2>
          <div className="w-12 h-1 bg-violet-600 dark:bg-cyan-400 mt-2 rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Details & Live Clock */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
              Let's build something next
            </h3>
            <p className="text-sm text-neutral-500 dark:text-neutral-450 leading-relaxed">
              If you need a system builder who can write custom MCP integration layers, configure robust Docker pipelines, or design predictive models, let's connect.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center space-x-3.5 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 hover:border-violet-500/20 dark:hover:border-cyan-500/20 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-violet-500/5 text-violet-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-neutral-450 dark:text-neutral-500">Email</span>
                  <span className="text-sm font-semibold text-neutral-750 dark:text-neutral-300">{profile.email}</span>
                </div>
              </a>

              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="flex items-center space-x-3.5 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 hover:border-violet-500/20 dark:hover:border-cyan-500/20 transition-all group"
              >
                <div className="p-2.5 rounded-lg bg-violet-500/5 text-violet-600 dark:text-cyan-400 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-neutral-450 dark:text-neutral-500">Phone</span>
                  <span className="text-sm font-semibold text-neutral-750 dark:text-neutral-300">{profile.phone}</span>
                </div>
              </a>

              <div className="flex items-center space-x-3.5 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30">
                <div className="p-2.5 rounded-lg bg-violet-500/5 text-violet-600 dark:text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-mono text-neutral-450 dark:text-neutral-500">Location</span>
                  <span className="text-sm font-semibold text-neutral-750 dark:text-neutral-300">{profile.location}</span>
                </div>
              </div>

              {/* Dynamic Local Clock Block */}
              <div className="p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 backdrop-blur-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center space-x-2 text-xs font-mono font-medium text-neutral-500 dark:text-neutral-455">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    <span>KANPUR LOCAL TIME</span>
                  </span>
                  <span className="text-xs font-mono font-semibold text-violet-600 dark:text-cyan-400 min-w-[85px] text-right">
                    {localTime || "00:00:00 AM"}
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 pt-2 border-t border-neutral-200 dark:border-neutral-800">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${currentStatus.color} animate-pulse`} />
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal">
                    <strong className="text-neutral-700 dark:text-neutral-300">{currentStatus.status}</strong>: {currentStatus.text}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form & Map Mockup */}
          <div className="lg:col-span-7 space-y-6">
            <form onSubmit={handleSubmit} className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 backdrop-blur-sm space-y-4 text-left">
              <div>
                <label htmlFor="name" className="block text-xs font-mono font-semibold text-neutral-500 dark:text-neutral-455 mb-1.5 uppercase">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg border bg-transparent text-sm text-neutral-850 dark:text-neutral-200 focus:outline-none transition-all ${
                    errors.name
                      ? "border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-neutral-250 dark:border-neutral-800 focus:border-violet-600 dark:focus:border-cyan-400"
                  }`}
                  placeholder="Enter your name"
                />
                {errors.name && <p className="text-xs text-red-500 mt-1 font-mono">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-mono font-semibold text-neutral-500 dark:text-neutral-455 mb-1.5 uppercase">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg border bg-transparent text-sm text-neutral-850 dark:text-neutral-200 focus:outline-none transition-all ${
                    errors.email
                      ? "border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-neutral-250 dark:border-neutral-800 focus:border-violet-600 dark:focus:border-cyan-400"
                  }`}
                  placeholder="name@example.com"
                />
                {errors.email && <p className="text-xs text-red-500 mt-1 font-mono">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono font-semibold text-neutral-500 dark:text-neutral-455 mb-1.5 uppercase">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-lg border bg-transparent text-sm text-neutral-850 dark:text-neutral-200 focus:outline-none transition-all ${
                    errors.message
                      ? "border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-neutral-250 dark:border-neutral-800 focus:border-violet-600 dark:focus:border-cyan-400"
                  }`}
                  placeholder="Write your message details..."
                />
                {errors.message && <p className="text-xs text-red-500 mt-1 font-mono">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSuccess}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg bg-neutral-900 hover:bg-neutral-850 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-950 font-medium transition-all text-sm disabled:bg-emerald-600 disabled:text-white dark:disabled:bg-emerald-600 dark:disabled:text-white"
              >
                {isSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Submitted Successfully</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {statusMessage && (
                <p className="text-xs font-mono text-center text-neutral-550 dark:text-neutral-450 mt-2">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
