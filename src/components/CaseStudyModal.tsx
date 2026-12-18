import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import { CaseStudy, WHATSAPP_NUMBER } from '../data/consultantData';
import { EditorialImage } from './EditorialVisuals';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onInquireSimilar: (studyTitle: string) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  study,
  onClose,
  onInquireSimilar,
}) => {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  const whatsappDirect = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Sarah, I read your case study on ${study.client} (${study.headlineMetric}) and would love to discuss a similar approach.`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white text-[#1C1214] border border-[#DFD2D4] shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Burgundy Header Bar */}
        <div className="bg-[#590B15] text-white px-6 py-5 sm:px-8 sm:py-6 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs text-[#F3DADF] flex flex-wrap items-center gap-2">
              <span>{study.client}</span>
              <span aria-hidden="true">·</span>
              <span>{study.industry}</span>
              <span aria-hidden="true">·</span>
              <span>{study.timeframe}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight mt-1 text-balance"
            >
              {study.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Case Study Editorial Banner */}
          <div className="relative h-48 sm:h-56 bg-[#FAF7F7] border border-[#E5DADC] overflow-hidden">
            <EditorialImage
              src={study.image}
              alt={study.imageAlt}
              fallbackTitle={study.client}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quantified Results Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-b border-[#E5DADC] pb-6">
            {study.results.map((res) => (
              <div key={res.label} className="bg-[#FAF7F7] border border-[#E5DADC] p-4">
                <div className="text-xs text-[#6B4A4F]">{res.label}</div>
                <div className="font-display text-3xl font-bold text-[#590B15] tabular-nums mt-1">
                  {res.value}
                </div>
                <div className="text-xs text-[#544043] mt-1">{res.context}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Scope */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-5">
              <h3 className="font-display text-lg uppercase tracking-wide text-[#590B15] mb-2">
                The Challenge
              </h3>
              <p className="text-sm text-[#3F2F32] leading-relaxed">{study.challenge}</p>
              <div className="mt-4 pt-4 border-t border-[#E5DADC] text-xs text-[#6B4A4F]">
                Disciplines: {study.serviceLabels.join(' · ')}
              </div>
            </div>

            <div className="md:col-span-7">
              <h3 className="font-display text-lg uppercase tracking-wide text-[#590B15] mb-2">
                Execution Strategy
              </h3>
              <ul className="space-y-2.5">
                {study.strategy.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1C1214]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#590B15] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-5 border-t border-[#E5DADC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <a
              href={whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Discuss via WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquireSimilar(study.title);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] bg-[#590B15] hover:bg-[#43070F] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request Similar Strategy</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
