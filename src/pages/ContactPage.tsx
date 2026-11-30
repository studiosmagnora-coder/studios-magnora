import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { SERVICES } from '../data/studioData';
import { ContactDecorations } from '../components/StudioDecorations';
import { AnimatedHeading } from '../components/AnimatedHeading';

interface ContactPageProps {
  preselectedInterest?: string;
}

const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 – ₹1,25,000',
  '₹1,25,000 – ₹2,50,000',
  '₹2,50,000+',
];

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedInterest,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    preselectedInterest || SERVICES[0].title
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    service: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedInterest) {
      setService(preselectedInterest);
    }
  }, [preselectedInterest]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!message.trim() || message.trim().length < 15) {
      nextErrors.message =
        'Please share a short summary of your project (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      service,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="flex flex-col w-full bg-gradient-contact-mesh relative overflow-hidden">
      <ContactDecorations />
      <section className="relative z-10 px-5 sm:px-6 lg:px-8 pt-10 pb-8 md:pt-14 md:pb-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-2 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4A9E8]">
              Start a Conversation
            </p>
            <AnimatedHeading
              as="h1"
              immediate
              className="font-serif text-4xl sm:text-5xl font-normal text-white"
              segments={[
                { text: "Let's Build Something" },
                { text: 'Extraordinary', className: 'text-gradient-lilac italic font-semibold' },
                { text: 'Together.' },
              ]}
            />
            <p className="text-base text-[#F5F3FA]/85 font-light leading-relaxed">
              Share a few details about your business and timeline. Our studio team responds within one business day.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-[#C4A9E8]/45 shadow-[0_28px_64px_-14px_rgba(14,10,26,0.55)]">
            {submittedData ? (
              <div className="py-8 flex flex-col items-center text-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#e7deff] flex items-center justify-center text-[#4d3c8a]">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1c1a29]">
                  Thank You, {submittedData.name}
                </h2>
                <p className="text-sm sm:text-base text-[#484550] max-w-md leading-relaxed">
                  Your enquiry for{' '}
                  <span className="font-semibold text-[#1c1a29]">
                    {submittedData.service}
                  </span>{' '}
                  has been recorded. We will follow up at{' '}
                  <span className="font-semibold text-[#4d3c8a]">
                    {submittedData.email}
                  </span>{' '}
                  within 24 hours.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-11 px-6 rounded-full border border-[#cac4d2] text-xs font-semibold uppercase tracking-wider text-[#484550] hover:text-[#1c1a29] hover:border-[#4d3c8a] transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                  <a
                    href={`mailto:studiosmagnora@gmail.com?subject=${encodeURIComponent(
                      `Project Enquiry: ${submittedData.service}`
                    )}`}
                    className="h-11 px-6 rounded-full bg-[#6554a4] hover:bg-[#4d3c8a] text-white text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center transition-colors"
                  >
                    Email Studio Directly
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold text-[#1c1a29] uppercase tracking-wider"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="Your name"
                      className="h-12 px-4 rounded-xl border border-[#cac4d2] bg-[#fdf8ff] text-sm text-[#1c1a29] placeholder:text-[#797582] focus:outline-none focus:border-[#6554a4] focus:ring-2 focus:ring-[#e7deff]"
                    />
                    {errors.name && (
                      <p className="text-xs text-[#ba1a1a] font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold text-[#1c1a29] uppercase tracking-wider"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="you@company.com"
                      className="h-12 px-4 rounded-xl border border-[#cac4d2] bg-[#fdf8ff] text-sm text-[#1c1a29] placeholder:text-[#797582] focus:outline-none focus:border-[#6554a4] focus:ring-2 focus:ring-[#e7deff]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#ba1a1a] font-medium">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold text-[#1c1a29] uppercase tracking-wider"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="+91 90144 25733"
                      className="h-12 px-4 rounded-xl border border-[#cac4d2] bg-[#fdf8ff] text-sm text-[#1c1a29] placeholder:text-[#797582] focus:outline-none focus:border-[#6554a4] focus:ring-2 focus:ring-[#e7deff]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#ba1a1a] font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-service"
                      className="text-xs font-semibold text-[#1c1a29] uppercase tracking-wider"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="h-12 px-4 rounded-xl border border-[#cac4d2] bg-[#fdf8ff] text-sm text-[#1c1a29] focus:outline-none focus:border-[#6554a4] focus:ring-2 focus:ring-[#e7deff]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Custom Project / Not Sure Yet">
                        Custom Project / Not Sure Yet
                      </option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-[#1c1a29] uppercase tracking-wider">
                    Estimated Budget Range
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {BUDGET_OPTIONS.map((option) => {
                      const active = budget === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setBudget(option)}
                          className={`h-11 px-3 rounded-xl text-xs font-medium transition-colors tabular-nums ${
                            active
                              ? 'bg-[#6554a4] text-white'
                              : 'bg-[#f7f1ff] text-[#484550] border border-[#e5dff5] hover:border-[#6554a4]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-[#1c1a29] uppercase tracking-wider"
                  >
                    Project Goals &amp; Details *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    placeholder="Tell us about your business, what you're looking to launch or redesign, and your target timeline..."
                    className="p-4 rounded-xl border border-[#cac4d2] bg-[#fdf8ff] text-sm text-[#1c1a29] placeholder:text-[#797582] focus:outline-none focus:border-[#6554a4] focus:ring-2 focus:ring-[#e7deff] resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-[#ba1a1a] font-medium">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="h-12 px-8 rounded-full bg-[#6554a4] hover:bg-[#4d3c8a] text-white text-xs font-semibold uppercase tracking-wider shadow-md active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2 self-start"
                >
                  <span>Submit Project Enquiry</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Right: Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-white/10 backdrop-blur-xl border border-[#C4A9E8]/35 text-[#F5F3FA] p-6 sm:p-7 rounded-2xl flex flex-col gap-5 shadow-[0_18px_40px_-12px_rgba(14,10,26,0.45)]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#C4A9E8]">
                  Direct Studio Channels
                </p>
                <AnimatedHeading
                  as="h2"
                  className="font-serif text-2xl font-medium text-white mt-1"
                  segments={[{ text: 'Connect Directly' }]}
                />
              </div>

              <div className="flex flex-col gap-4 text-sm">
                <a
                  href="mailto:studiosmagnora@gmail.com"
                  className="flex items-start gap-3 text-[#ddd7ed] hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#C4A9E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#C4A9E8]">
                      Email
                    </p>
                    <p className="font-medium text-white">
                      studiosmagnora@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919014425733"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#ddd7ed] hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#C4A9E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#C4A9E8]">
                      Phone / WhatsApp
                    </p>
                    <p className="font-medium text-white tabular-nums">
                      +91 90144 25733
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-[#ddd7ed]">
                  <MapPin className="w-5 h-5 text-[#C4A9E8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#C4A9E8]">
                      Studio Location
                    </p>
                    <p className="font-medium text-white">Hyderabad, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-[#C4A9E8]/30 flex flex-col gap-3 text-[#F5F3FA]">
              <h3 className="font-serif text-lg font-semibold text-white">
                What Happens Next?
              </h3>
              <ol className="flex flex-col gap-2.5 text-sm text-[#F5F3FA]/85">
                <li className="flex items-baseline gap-2.5">
                  <span className="font-serif font-semibold text-[#C4A9E8] tabular-nums">
                    01.
                  </span>
                  <span>We review your goals and respond within 24 hours.</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-serif font-semibold text-[#C4A9E8] tabular-nums">
                    02.
                  </span>
                  <span>A 20-minute discovery call to align on scope and features.</span>
                </li>
                <li className="flex items-baseline gap-2.5">
                  <span className="font-serif font-semibold text-[#C4A9E8] tabular-nums">
                    03.
                  </span>
                  <span>Clear proposal with milestones, deliverables, and fixed quote.</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
