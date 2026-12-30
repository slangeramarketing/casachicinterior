"use client";

import { FiMail, FiPhone, FiMapPin, FiSend, FiLoader, FiCheckCircle } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import cities from "@/lib/data/indian-cities.json";
import { useState } from "react";
import { submitContactAction } from "@/app/(public)/actions/public.message.action";
import Alert, { AlertType } from "@/components/common/Alert";

interface ContactSectionProps {
  /** "h1" on the /contact page (its primary heading), "h2" when embedded on the home page. */
  headingAs?: "h1" | "h2";
  /** Optional heading override managed from the dashboard (Page SEO). */
  heading?: string;
  /** "dark" is used on the /portfolio pages. */
  theme?: "light" | "dark";
}

export default function ContactSection({ headingAs = "h2", heading, theme = "light" }: ContactSectionProps) {
  const HeadingTag = headingAs;
  const isDark = theme === "dark";
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    customCity: "",
    message: "",
  });

  const [alert, setAlert] = useState<AlertType | null>(null);


  const [status, setStatus] = useState<{
    loading: boolean;
    error: string | null;
    success: boolean;
  }>({
    loading: false,
    error: null,
    success: false,
  });

  const updateField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);
    setStatus({ loading: true, error: null, success: false });

    const finalCity = form.city === "Other" ? form.customCity : form.city;

    // REQUIRED FIELD CHECK
    if (!form.name || !form.phone || !finalCity || !form.message) {
      setStatus({ loading: false, error: null, success: false });
      setAlert({
        type: "error",
        title: "Missing required fields",
        message: "Please fill all required fields before submitting.",
      });
      return;
    }

    // PHONE VALIDATION
    if (!isValidPhone(form.phone)) {
      setStatus({ loading: false, error: null, success: false });
      setAlert({
        type: "error",
        title: "Invalid phone number",
        message: "Phone number must contain exactly 10 digits.",
      });
      return;
    }

    // EMAIL VALIDATION (OPTIONAL)
    if (form.email && !isValidEmail(form.email)) {
      setStatus({ loading: false, error: null, success: false });
      setAlert({
        type: "error",
        title: "Invalid email address",
        message: "Please enter a valid email address or leave it blank.",
      });
      return;
    }

    try {
      await submitContactAction({
        name: form.name,
        email: form.email,
        phone: form.phone,
        city: finalCity,
        message: form.message,
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        city: "",
        customCity: "",
        message: "",
      });

      setAlert({
        type: "success",
        title: "Inquiry submitted successfully",
        message:
          "Thank you for reaching out. Our team will contact you shortly.",
      });

      setStatus({ loading: false, error: null, success: true });
    } catch {
      setStatus({ loading: false, error: null, success: false });
      setAlert({
        type: "error",
        title: "Submission failed",
        message: "Something went wrong. Please try again later.",
      });
    }
  };



  return (
    <section className={`w-full py-34 ${isDark ? 'bg-[#050505] relative z-50' : 'bg-[#F2F2F2]'} overflow-hidden`} id="contact">
      <div className="max-w-6xl mx-auto md:px-6 px-2">

        {/* HEADER - Slide Up Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#F97316] font-bold tracking-widest text-xs uppercase bg-[#F97316]/10 px-4 py-1.5 rounded-full">
            Connect With Us
          </span>
          <HeadingTag className={`text-3xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-[#090F1A]'} mt-4`}>
            {heading ? (
              heading
            ) : (
              <>
                Let’s Design Your <span className="text-[#F97316]">Dream Space</span>
              </>
            )}
          </HeadingTag>
          <p className={`mt-4 max-w-xl mx-auto ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Ready to transform your home? Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

          {/* LEFT: CONTACT INFO - Premium Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <ContactInfo isDark={isDark} icon={<FiMail />} title="Email Us" value="contact@casachicinterior.com" href="mailto:contact@casachicinterior.com" />
            <ContactInfo isDark={isDark} icon={<FiPhone />} title="Call Us" value="+91 87409 90990" href="tel:+918740990990" />
            <ContactInfo isDark={isDark} icon={<FiMapPin />} title="Visit Us" value="Delhi NCR, Noida Sector 62" />

            {/* Design Element */}
            <div className={`hidden lg:block p-8 ${isDark ? 'bg-zinc-900 border border-zinc-800' : 'bg-[#0c1f43]'} rounded mt-10 relative overflow-hidden text-white`}>
              <p className="text-xl font-medium relative z-10">"Design is not just what it looks like, it's how it works."</p>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#F97316] rounded-full blur-3xl opacity-30" />
            </div>
          </motion.div>

          {/* RIGHT: THE FORM - Clean Elevated Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`lg:col-span-2 ${isDark ? 'bg-[#0a0a0a] border border-white/5 shadow-2xl shadow-black' : 'bg-white shadow-2xl shadow-black/5'} rounded p-8 md:p-12 relative`}
          >
            {/* Status Messages with AnimatePresence */}
            <AnimatePresence mode="wait">
              {status.error && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 text-red-700 text-sm flex items-center gap-3">
                  <span>{status.error}</span>
                </motion.div>
              )}
              {status.success && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  className="bg-green-50 border-l-4 border-green-500 p-4 mb-8 text-green-800 text-sm flex items-center gap-3">
                  <FiCheckCircle className="shrink-0" />
                  <span>Thank you! Your vision is one step closer to reality.</span>
                </motion.div>
              )}
            </AnimatePresence>
            <div>
              {alert && (
                <div className="mb-6">
                  <Alert
                    type={alert.type}
                    title={alert.title}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                  />
                </div>
              )}
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className={`text-xs font-bold uppercase tracking-wider ml-1 ${isDark ? 'text-gray-300' : 'text-[#090F1A]'}`}>Full Name</label>
                  <input id="name" type="text" name="name" value={form.name} onChange={updateField} placeholder="John Doe"
                    className={`w-full ${isDark ? 'bg-zinc-900 text-white placeholder-zinc-500' : 'bg-[#F2F2F2] text-black'} border-none rounded-md px-5 py-3 text-sm focus:ring-2 focus:ring-[#F97316] transition-all outline-none`} required />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className={`text-xs font-bold uppercase tracking-wider ml-1 ${isDark ? 'text-gray-300' : 'text-[#090F1A]'}`}>Email Address</label>
                  <input id="email" type="email" name="email" value={form.email} onChange={updateField} placeholder="john@example.com"
                    className={`w-full ${isDark ? 'bg-zinc-900 text-white placeholder-zinc-500' : 'bg-[#F2F2F2] text-black'} border-none rounded-md px-5 py-3 text-sm focus:ring-2 focus:ring-[#F97316] transition-all outline-none`} />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="phone" className={`text-xs font-bold uppercase tracking-wider ml-1 ${isDark ? 'text-gray-300' : 'text-[#090F1A]'}`}>Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      if (val.length <= 10) {
                        setForm((prev) => ({ ...prev, phone: val }));
                      }
                    }}
                    placeholder="10 digit mobile number"
                    className={`w-full ${isDark ? 'bg-zinc-900 text-white placeholder-zinc-500' : 'bg-[#F2F2F2] text-black'} border-none rounded-md px-5 py-3 text-sm focus:ring-2 focus:ring-[#F97316] transition-all outline-none`}
                    required
                  />

                </div>

                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="city" className={`text-xs font-bold uppercase tracking-wider ml-1 ${isDark ? 'text-gray-300' : 'text-[#090F1A]'}`}>Location</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select id="city" name="city" value={form.city} onChange={updateField}
                      className={`w-full ${isDark ? 'bg-zinc-900 text-white' : 'bg-[#F2F2F2] text-black'} border-none rounded-md px-5 py-3 text-sm focus:ring-2 focus:ring-[#F97316] transition-all outline-none appearance-none`} required >
                      <option value="" disabled>Select City</option>
                      {cities.map((cityName) => (<option key={cityName} value={cityName}>{cityName}</option>))}
                    </select>
                    {form.city === "Other" && (
                      <motion.input initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                        id="customCity" type="text" name="customCity" value={form.customCity} onChange={updateField} placeholder="Enter city name"
                        className={`w-full ${isDark ? 'bg-zinc-900 text-white placeholder-zinc-500' : 'bg-[#F2F2F2] text-black'} border-none rounded-md px-5 py-3 text-sm focus:ring-2 focus:ring-[#F97316] transition-all outline-none`} required />
                    )}
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label htmlFor="message" className={`text-xs font-bold uppercase tracking-wider ml-1 ${isDark ? 'text-gray-300' : 'text-[#090F1A]'}`}>Message</label>
                  <textarea id="message" name="message" value={form.message} onChange={updateField} placeholder="Tell us about your space..." rows={4}
                    className={`w-full ${isDark ? 'bg-zinc-900 text-white placeholder-zinc-500' : 'bg-[#F2F2F2] text-black'} border-none rounded-md px-5 py-3 text-sm focus:ring-2 focus:ring-[#F97316] transition-all outline-none resize-none`} required />
                </div>

                <button
                  type="submit"
                  disabled={status.loading}
                  className="md:col-span-2 w-full bg-[#F97316] text-white font-bold py-3 rounded-md shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:bg-orange-300"
                >
                  {status.loading ? <FiLoader className="animate-spin" /> : <FiSend />}
                  {status.loading ? "Processing..." : "Submit Inquiry"}
                </button>
              </form>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ icon, title, value, href, isDark }: { icon: React.ReactNode; title: string; value: string; href?: string; isDark?: boolean }) {
  const Content = (
    <div className={`flex items-center gap-5 p-6 ${isDark ? 'bg-[#0a0a0a] border-zinc-800 hover:border-[#F97316]/30' : 'bg-white border-gray-100 hover:border-[#F97316]/30'} rounded-md border transition-all group`}>
      <div className="w-12 h-12 rounded-md bg-[#F97316]/10 flex items-center justify-center text-[#F97316] text-xl group-hover:bg-[#F97316] group-hover:text-white transition-all">
        {icon}
      </div>
      <div>
        <p className={`text-[10px] uppercase font-bold tracking-widest ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{title}</p>
        <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-[#090F1A]'}`}>{value}</p>
      </div>
    </div>
  );

  return href ? <a href={href} className="block">{Content}</a> : Content;
}


function isValidPhone(phone: string): boolean {
  return /^[0-9]{10}$/.test(phone);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
