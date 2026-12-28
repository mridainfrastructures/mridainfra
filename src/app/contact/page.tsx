"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlassSurface from "@/components/ui/GlassSurface";
import VillaSketchBackground from "@/components/VillaSketchBackground";
import { MRIDA_CONTACT } from "@/data/architecturalData";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(
    "Full Home Interior & Living Room"
  );
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, projectType, location, message }),
      });
      if (!response.ok) {
        setError((await response.json()).error);
        return;
      }
      setSubmitted(true);
    } catch {
      setError("Unable to submit. Please retry or contact us via WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  const whatsappUrl = `https://wa.me/${MRIDA_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello Mrida Infra,\nName: ${name || "Prospective Client"}\nPhone: ${phone || "N/A"}\nProject Type: ${projectType}\nLocation: ${location || "Andhra Pradesh / Telangana"}\nDetails: ${message || "Would like to book a free consultation."}`
  )}`;

  return (
    <main className="relative min-h-screen bg-[#FAF9F6] text-[#111114]">
      <VillaSketchBackground />
      <Navbar />

      <div className="relative z-10 overflow-x-clip">
        <div className="relative pt-28 sm:pt-36">
          <section className="relative mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
            <div className="mb-14 max-w-2xl">
              <h1 className="font-sans text-4xl font-semibold tracking-tight text-[#111114] sm:text-6xl">
                Talk to us about your project
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-[#52525B] sm:text-base">
                We&apos;re here to assist you across Andhra Pradesh &amp;
                Telangana. Share your vision and our team will guide you with
                clear, upfront estimates and layout planning.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={26}
                  refraction={false}
                  backgroundOpacity={0.68}
                  saturation={1.2}
                >
                  <div className="w-full p-4 text-left sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#3F3F46]" />
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                          Headquarters
                        </p>
                        <p className="mt-2 text-base text-[#111114]">
                          {MRIDA_CONTACT.address}
                        </p>
                        <p className="mt-1 text-xs text-[#52525B]">
                          {MRIDA_CONTACT.region}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassSurface>

                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={26}
                  refraction={false}
                  backgroundOpacity={0.68}
                  saturation={1.2}
                >
                  <div className="w-full p-4 text-left sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#3F3F46]" />
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                          Call Us Directly
                        </p>
                        <div className="mt-2 space-y-1.5 text-base text-[#111114]">
                          {MRIDA_CONTACT.phones.map((num) => (
                            <a
                              key={num}
                              href={`tel:${num.replace(/\s+/g, "")}`}
                              className="block transition-colors hover:text-[#3F3F46]"
                            >
                              {num}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassSurface>

                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={26}
                  refraction={false}
                  backgroundOpacity={0.68}
                  saturation={1.2}
                >
                  <div className="w-full p-4 text-left sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#3F3F46]" />
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#3F3F46] uppercase">
                          Email &amp; Official Links
                        </p>
                        <a
                          href={`mailto:${MRIDA_CONTACT.email}`}
                          className="mt-2 block break-all text-base text-[#111114] transition-colors hover:text-[#3F3F46]"
                        >
                          {MRIDA_CONTACT.email}
                        </a>
                        <div className="mt-3 flex flex-wrap gap-4 font-mono text-xs text-[#52525B]">
                          <a
                            href={MRIDA_CONTACT.website}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#111114]"
                          >
                            mridainfra.com
                          </a>
                          <a
                            href={MRIDA_CONTACT.youtube}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#111114]"
                          >
                            YouTube @mridainfra
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassSurface>
              </div>

              <div className="lg:col-span-7">
                <GlassSurface
                  width="100%"
                  height="auto"
                  borderRadius={28}
                  refraction={false}
                  backgroundOpacity={0.68}
                  saturation={1.2}
                >
                  <div className="w-full p-4 text-left sm:p-6">
                  {submitted ? (
                    <div className="py-10 text-center">
                      <CheckCircle2 className="mx-auto h-10 w-10 text-[#3F3F46]" />
                      <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-[#111114]">
                        Consultation Request Received
                      </h2>
                      <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B]">
                        Our team has received your details. You can also reach us on WhatsApp or by email.
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase shadow-lg transition-transform hover:scale-105"
                        >
                          <span>Send via WhatsApp</span>
                        </a>
                        <a
                          href={`mailto:${MRIDA_CONTACT.email}?subject=${encodeURIComponent(
                            `Consultation: ${projectType}`
                          )}&body=${encodeURIComponent(
                            `Name: ${name}\nPhone: ${phone}\nLocation: ${location}\n\n${message}`
                          )}`}
                          className="rounded-full border border-black/20 px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#111114] uppercase hover:border-[#3F3F46] hover:text-[#3F3F46]"
                        >
                          Open Email App
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="px-4 py-2 text-xs text-[#52525B] hover:text-[#111114]"
                        >
                          Edit details
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <h2 className="mb-2 font-sans text-2xl font-semibold tracking-tight text-[#111114]">
                        Book Your Free Consultation
                      </h2>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#52525B] uppercase">
                            Full Name *
                          </label>
                          <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-[#111114] placeholder:text-black/35 focus:border-[#3F3F46] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#52525B] uppercase">
                            Phone / WhatsApp *
                          </label>
                          <input
                            required
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91"
                            className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-[#111114] placeholder:text-black/35 focus:border-[#3F3F46] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#52525B] uppercase">
                            Email
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-[#111114] placeholder:text-black/35 focus:border-[#3F3F46] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#52525B] uppercase">
                            City / Location
                          </label>
                          <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Rajamahendravaram, Hyderabad..."
                            className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-[#111114] placeholder:text-black/35 focus:border-[#3F3F46] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#52525B] uppercase">
                          Project Scope
                        </label>
                        <select
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full rounded-xl border border-black/15 bg-white/90 px-4 py-3 text-sm text-[#111114] focus:border-[#3F3F46] focus:outline-none"
                        >
                          <option>Full Home Interior &amp; Living Room</option>
                          <option>Modular Kitchen & Dining</option>
                          <option>Full Residential Construction</option>
                          <option>Bedroom & Divine Room Design</option>
                          <option>Commercial / Office Interior</option>
                        </select>
                      </div>

                      <div>
                        <label className="mb-1.5 block font-mono text-[10px] tracking-[0.18em] text-[#52525B] uppercase">
                          Project Details
                        </label>
                        <textarea
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your plot size, home dimensions, or timeline..."
                          className="w-full rounded-xl border border-black/15 bg-white/80 px-4 py-3 text-sm text-[#111114] placeholder:text-black/35 focus:border-[#3F3F46] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        {error && <p role="alert" className="w-full text-sm text-red-700">{error}</p>}
                        <button
                          disabled={sending}
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-full bg-[#111114] px-7 py-3 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#3F3F46]"
                        >
                          <span>{sending ? "Sending..." : "Submit Now"}</span>
                        </button>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/70 bg-white/75 px-6 py-3 text-xs font-medium tracking-[0.14em] text-[#178a43] uppercase transition-colors hover:bg-[#25D366] hover:text-white"
                        >
                          <span>Direct WhatsApp</span>
                        </a>
                      </div>
                    </form>
                  )}
                  </div>
                </GlassSurface>
              </div>
            </div>
          </section>
        </div>

        <Footer />
      </div>

    </main>
  );
}
