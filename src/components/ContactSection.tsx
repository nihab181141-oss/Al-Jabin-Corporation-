import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { COLLABORATION_PATHS, FOUNDER, VENTURES, VentureId } from '../data/ventures';

interface ContactSectionProps {
  preselectedTarget?: VentureId | 'corporation';
  onBackHome: () => void;
}

export function ContactSection({
  preselectedTarget = 'corporation',
  onBackHome,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryTarget, setInquiryTarget] = useState<string>(preselectedTarget);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInquiryTarget(preselectedTarget);
  }, [preselectedTarget]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your message or partnership inquiry.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" aria-labelledby="partnership-heading" className="pt-5 pb-10 sm:pt-10 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb */}
        <div className="mb-5 sm:mb-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 min-h-[40px] font-mono-label text-[11px] sm:text-xs text-[#FFFDF6] hover:text-[#82E575] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82E575]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Home</span>
          </button>

          <span className="font-mono-label text-[11px] sm:text-xs text-[#82E575]">
            Partnerships &amp; Contact
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
          <div className="lg:col-span-5 bg-[#004C41] text-[#FFFDF6] rounded-2xl sm:rounded-3xl p-5 sm:p-10 flex flex-col justify-between gap-6 sm:gap-8">
            <div>
              <p className="font-mono-label text-[11px] sm:text-xs text-[#82E575]">
                Partnerships &amp; Contact
              </p>
              <h1
                id="partnership-heading"
                className="mt-2.5 sm:mt-3 font-display text-[2.2rem] sm:text-5xl tracking-tight leading-[0.95] text-balance"
              >
                Let&apos;s Build the Future Together
              </h1>
              <p className="mt-3 sm:mt-4 font-condensed text-base sm:text-lg text-[#FFFDF6]/90 leading-relaxed">
                We welcome conversations with potential partners, collaborators, and organizations interested in exploring opportunities across our growing portfolio of ventures.
              </p>

              <div className="mt-5 sm:mt-6 space-y-4 pt-4 sm:pt-5 border-t border-[#FFFDF6]/20">
                {COLLABORATION_PATHS.map((path) => (
                  <div key={path.title}>
                    <p className="font-condensed font-bold text-base text-[#82E575]">
                      {path.title}
                    </p>
                    <p className="mt-0.5 font-condensed text-sm text-[#FFFDF6]/80 leading-relaxed">
                      {path.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 sm:pt-5 border-t border-[#FFFDF6]/20 space-y-1.5">
              <p className="font-mono-label text-xs text-[#FFFDF6]/75">
                Founder &amp; CEO: {FOUNDER.name}
              </p>
              <a
                href={FOUNDER.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit founder portfolio website (opens in a new tab)"
                className="inline-flex items-center gap-1 min-h-[36px] font-mono-label text-xs text-[#82E575] hover:text-[#FFFDF6] underline underline-offset-4"
              >
                <span>Founder Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F4EFE6] text-[#161616] rounded-2xl sm:rounded-3xl p-5 sm:p-10 flex flex-col justify-center">
            {submitted ? (
              <div className="h-full flex flex-col justify-center items-start gap-4 py-6">
                <div className="w-12 h-12 rounded-2xl bg-[#82E575] text-[#161616] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-[#004C41] leading-none">
                  Inquiry Received
                </h2>
                <p className="font-condensed text-lg text-[#161616]/85 max-w-md">
                  Thank you, {name.trim()}. Your inquiry has been recorded for Al Jabin Corporation.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#161616] text-[#FFFDF6] font-condensed font-bold text-sm hover:bg-[#004C41] transition-colors duration-150 cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#004C41] leading-none">
                    Start a Conversation
                  </h2>
                  <p className="mt-2 font-condensed text-base text-[#161616]/75">
                    Choose whether your inquiry relates to Al Jabin Corporation as a whole or a specific venture in the portfolio.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-label text-xs text-[#161616] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFDF6] border border-[#161616]/20 font-condensed text-base text-[#161616] placeholder:text-[#161616]/45 focus:outline-2 focus:outline-[#004C41]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-label text-xs text-[#161616] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFDF6] border border-[#161616]/20 font-condensed text-base text-[#161616] placeholder:text-[#161616]/45 focus:outline-2 focus:outline-[#004C41]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-target"
                    className="block font-mono-label text-xs text-[#161616] mb-1.5"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="contact-target"
                    value={inquiryTarget}
                    onChange={(e) => setInquiryTarget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF6] border border-[#161616]/20 font-condensed text-base text-[#161616] focus:outline-2 focus:outline-[#004C41]"
                  >
                    <option value="corporation">
                      Al Jabin Corporation — Corporate &amp; Strategic Partnerships
                    </option>
                    {VENTURES.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({v.industry})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-label text-xs text-[#161616] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of your collaboration, project, or partnership interest."
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF6] border border-[#161616]/20 font-condensed text-base text-[#161616] placeholder:text-[#161616]/45 focus:outline-2 focus:outline-[#004C41]"
                  />
                </div>

                {error && (
                  <p role="alert" className="font-mono-label text-xs text-[#D50000]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-2xl bg-[#D50000] text-[#FFFDF6] font-condensed font-bold text-base hover:bg-[#161616] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161616]"
                >
                  Explore Partnership Opportunities
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
