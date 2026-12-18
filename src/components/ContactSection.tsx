import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  CONSULTANT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../data/consultantData';
import { ConsultationQrMatrix } from './EditorialVisuals';

interface ContactSectionProps {
  preselectedTopic?: string;
}

interface InquiryRecord {
  name: string;
  email: string;
  service: string;
  company: string;
  submittedAt: string;
}

const STORAGE_KEY = 'sarah_ahmed_last_inquiry';

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedTopic }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('SEO & Organic Growth');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as InquiryRecord) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (preselectedTopic) {
      setMessage(
        `Hi Sarah, I'd love to discuss a strategy inspired by "${preselectedTopic}".`
      );
    }
  }, [preselectedTopic]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name so Sarah knows who to reply to.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid work or personal email address.');
      return;
    }
    if (trimmedMessage.length < 12) {
      setError('Please share a brief note about your marketing goals or timeline.');
      return;
    }

    setError(null);
    const record: InquiryRecord = {
      name: trimmedName,
      email: trimmedEmail,
      company: company.trim() || 'Independent Brand',
      service,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues
    }
    setSubmittedRecord(record);
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-4"
    >
      {/* Left 7 Columns: White Editorial Inquiry Form (matches "WHAT'S NEXT" white card) */}
      <div className="lg:col-span-7 bg-white border border-[#DFD2D4] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DADC] pb-4 mb-6">
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#590B15]"
            >
              Start a Project
            </h2>
            <span className="text-xs text-[#6B4A4F]">
              Direct response within 24 business hours
            </span>
          </div>

          {submittedRecord ? (
            <div
              role="status"
              className="bg-[#FAF7F7] border border-[#E5DADC] p-6 space-y-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#166534] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl uppercase text-[#1C1214]">
                    Inquiry Received, {submittedRecord.name}
                  </h3>
                  <p className="text-sm text-[#4A383B] mt-1 leading-relaxed">
                    Thank you for reaching out regarding{' '}
                    <span className="font-semibold text-[#1C1214]">
                      {submittedRecord.service}
                    </span>{' '}
                    for {submittedRecord.company}. Sarah will review your goals and reply to{' '}
                    <span className="font-medium text-[#590B15]">
                      {submittedRecord.email}
                    </span>{' '}
                    shortly.
                  </p>
                  <p className="text-xs text-[#6B4A4F] mt-2">
                    Submitted on {submittedRecord.submittedAt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Fast-Track on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2.5 min-h-[44px] border border-[#DFD2D4] text-sm font-medium text-[#1C1214] hover:bg-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={validateAndSubmit} noValidate className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] px-4 py-3 text-sm"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A383B] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nadia Al-Mansoor"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF7F7] border border-[#DFD2D4] text-sm text-[#1C1214] placeholder:text-[#8E777B] focus:outline-none focus:border-[#590B15] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A383B] mb-1.5"
                  >
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF7F7] border border-[#DFD2D4] text-sm text-[#1C1214] placeholder:text-[#8E777B] focus:outline-none focus:border-[#590B15] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A383B] mb-1.5"
                  >
                    Brand / Website
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="yourbrand.com"
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF7F7] border border-[#DFD2D4] text-sm text-[#1C1214] placeholder:text-[#8E777B] focus:outline-none focus:border-[#590B15] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#4A383B] mb-1.5"
                  >
                    Primary Service Needed
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF7F7] border border-[#DFD2D4] text-sm text-[#1C1214] focus:outline-none focus:border-[#590B15] focus:bg-white transition-colors"
                  >
                    <option value="SEO & Organic Growth">SEO &amp; Organic Growth</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Content Writing & Strategy">
                      Content Writing &amp; Strategy
                    </option>
                    <option value="Email & Lifecycle Marketing">
                      Email &amp; Lifecycle Marketing
                    </option>
                    <option value="Full-Funnel Consulting Retainer">
                      Full-Funnel Consulting Retainer
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#4A383B] mb-1.5"
                >
                  Project Goals &amp; Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what channels you want to grow and your target launch window..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F7] border border-[#DFD2D4] text-sm text-[#1C1214] placeholder:text-[#8E777B] focus:outline-none focus:border-[#590B15] focus:bg-white transition-colors resize-y"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] bg-[#590B15] hover:bg-[#43070F] text-white text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Project Inquiry</span>
                </button>
                <span className="text-xs text-[#6B4A4F]">
                  Or email{' '}
                  <a
                    href={`mailto:${CONSULTANT_EMAIL}`}
                    className="underline text-[#590B15] font-medium"
                  >
                    {CONSULTANT_EMAIL}
                  </a>
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Bottom 4-step Onboarding Strip (mirrors the 4 circular icons in the template's WHAT'S NEXT card) */}
        <div className="mt-8 pt-5 border-t border-[#E5DADC]">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6B4A4F] mb-3">
            What Happens Next
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            {[
              { step: '01', title: 'Discovery Call', desc: '25-min goal & audit review' },
              { step: '02', title: 'Channel Audit', desc: 'SEO, social & email baseline' },
              { step: '03', title: '90-Day Roadmap', desc: 'Clear scope & KPI targets' },
              { step: '04', title: 'Launch & Scale', desc: 'Weekly execution sprints' },
            ].map((item) => (
              <div key={item.step} className="bg-[#FAF7F7] border border-[#E5DADC] p-3">
                <div className="font-mono text-[11px] font-semibold text-[#590B15]">
                  {item.step}
                </div>
                <div className="font-semibold text-[#1C1214] mt-0.5">{item.title}</div>
                <div className="text-[#544043] mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right 5 Columns: Direct WhatsApp & QR Consultation Card (matches bottom-right QR block in template) */}
      <div className="lg:col-span-5 bg-white border border-[#DFD2D4] p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="border-b border-[#E5DADC] pb-4 mb-6">
            <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-[#590B15]">
              Direct WhatsApp Line
            </h3>
            <p className="text-sm text-[#4A383B] mt-1">
              Prefer a quick voice note or message? Connect with Sarah directly on WhatsApp to
              check availability for audits and retainers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 bg-[#FAF7F7] border border-[#E5DADC] p-5">
            <ConsultationQrMatrix />
            <div className="space-y-3 text-center sm:text-left">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#6B4A4F]">
                  Consultation Line
                </div>
                <div className="font-mono text-base font-semibold text-[#1C1214] mt-0.5">
                  {WHATSAPP_DISPLAY}
                </div>
              </div>
              <p className="text-xs text-[#544043] leading-relaxed">
                Scan the code on mobile or tap the button below to start a WhatsApp chat with
                pre-filled project context.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 min-h-[44px] bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E5DADC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#544043]">
          <div className="inline-flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#590B15]" aria-hidden="true" />
            <span>{CONSULTANT_EMAIL}</span>
          </div>
          <span className="font-mono text-[#590B15]">MON–FRI · 09:00–18:00 GMT</span>
        </div>
      </div>
    </section>
  );
};
