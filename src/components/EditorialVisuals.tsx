import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Search,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { HERO_PORTRAIT_IMAGE } from '../data/consultantData';

/**
 * Resilient image component satisfying Zero-Broken-Image Policy
 */
export const EditorialImage: React.FC<{
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}> = ({ src, alt, fallbackTitle, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#590B15] to-[#3B060D] text-white flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-[#F3DADF] mb-2" aria-hidden="true" />
        <span className="font-display text-lg uppercase tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/**
 * Editorial Portrait & Strategy Frame used in the Hero Banner.
 * Features Sarah Ahmed's studio editorial portrait cleanly framed on crisp off-white,
 * matching the model cutout focal composition of the reference template,
 * with a Zero-Broken-Image fallback container.
 */
export const HeroEditorialFrame: React.FC<{ onScrollToPortfolio: () => void }> = ({
  onScrollToPortfolio,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full h-full min-h-[380px] lg:h-[470px] flex flex-col justify-between bg-[#FAF7F7] border border-[#DFD2D4] overflow-hidden">
      {/* Main Studio Portrait Container */}
      <div className="relative flex-1 min-h-[320px] bg-white overflow-hidden">
        {!imgError ? (
          <img
            src={HERO_PORTRAIT_IMAGE}
            alt="Editorial cartoon illustration of Sarah Ahmed, a digital marketing consultant wearing a deep burgundy hijab and charcoal blazer holding a laptop"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-[#590B15] to-[#3B060D] flex flex-col items-center justify-center p-6 text-white text-center">
            <UserCheck className="w-10 h-10 mb-3 text-[#F3DADF]" aria-hidden="true" />
            <div className="font-display text-3xl font-bold uppercase tracking-wide">
              Sarah Ahmed
            </div>
            <p className="text-xs text-[#F3DADF] mt-1">
              Freelance Digital Marketing Consultant
            </p>
          </div>
        )}

        {/* Measured Contrast Scrim & Editorial Caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white flex items-end justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#F3DADF]">
              Principal Strategist
            </div>
            <div className="font-display text-xl sm:text-2xl uppercase tracking-tight leading-none mt-0.5">
              Sarah Ahmed
            </div>
          </div>
          <div className="text-right">
            <div className="font-display text-xl sm:text-2xl font-bold tabular-nums leading-none">
              +185% AVG
            </div>
            <div className="text-[11px] text-[#F3DADF] mt-0.5">Organic Pipeline Lift</div>
          </div>
        </div>
      </div>

      {/* Bottom editorial action bar */}
      <div className="bg-white border-t border-[#DFD2D4] px-4 sm:px-5 py-3 flex items-center justify-between gap-3 shrink-0">
        <span className="text-xs text-[#544043]">
          SEO <span aria-hidden="true">·</span> Social <span aria-hidden="true">·</span> Content{' '}
          <span aria-hidden="true">·</span> Email
        </span>
        <button
          type="button"
          onClick={onScrollToPortfolio}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#590B15] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View Case Studies</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

/**
 * Dual mobile mockup cards matching the "MIDDLE OF THE FUNNEL" right card in the template
 */
export const FunnelPhoneMockups: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Screen 1: Social Reel Hook */}
      <div className="bg-[#1A0609] border border-white/25 rounded-xl p-3 text-white flex flex-col justify-between min-h-[156px]">
        <div className="flex items-center justify-between text-[10px] text-[#E6C5C9]">
          <span className="font-mono">REEL · 0:28</span>
          <span>42% Saves</span>
        </div>
        <div className="my-2 bg-gradient-to-br from-[#7A1320] to-[#3B060D] border border-white/15 rounded-lg p-2.5">
          <p className="font-display text-sm uppercase tracking-wide leading-tight">
            3 Hooks That Double Product Saves
          </p>
          <p className="text-[11px] text-[#F3DADF] mt-1">Organic Social Funnel</p>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#E6C5C9]">
          <span>Reach: 84.2K</span>
          <span className="font-semibold text-white">CTR 3.8%</span>
        </div>
      </div>

      {/* Screen 2: Email Flow */}
      <div className="bg-white border border-white/25 rounded-xl p-3 text-[#1C1214] flex flex-col justify-between min-h-[156px]">
        <div className="flex items-center justify-between text-[10px] text-[#6B4A4F]">
          <span className="font-mono">FLOW · DAY 02</span>
          <Mail className="w-3 h-3 text-[#590B15]" aria-hidden="true" />
        </div>
        <div className="my-2 bg-[#FAF7F7] border border-[#E5DADC] rounded-lg p-2.5">
          <p className="text-[10px] font-semibold text-[#590B15] uppercase tracking-wider">
            Welcome Sequence
          </p>
          <p className="font-display text-sm uppercase leading-tight mt-0.5 text-[#1C1214]">
            Founder Story &amp; First-Order Offer
          </p>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#544043]">
          <span>Open: 51%</span>
          <span className="font-semibold text-[#590B15]">Conv: 6.4%</span>
        </div>
      </div>
    </div>
  );
};

/**
 * Mini campaign graphic used inside Service Preview & Content Pillars
 */
export const ServiceGraphicPreview: React.FC<{ type: 'seo' | 'social' | 'content' | 'email' }> = ({
  type,
}) => {
  if (type === 'seo') {
    return (
      <div className="bg-[#FAF7F7] border border-[#E5DADC] p-4 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between text-xs text-[#6B4A4F] mb-3">
          <span className="font-medium inline-flex items-center gap-1.5">
            <Search className="w-3.5 h-3.5 text-[#590B15]" aria-hidden="true" />
            Search Console Growth
          </span>
          <span className="font-mono text-[#590B15]">6-MO TREND</span>
        </div>
        <div className="flex items-end gap-2 h-20 pt-2">
          {[28, 36, 44, 58, 74, 96].map((pct, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-[#590B15] transition-all duration-300"
                style={{ height: `${pct}%`, opacity: 0.45 + i * 0.11 }}
              />
              <span className="font-mono text-[10px] text-[#6B4A4F]">M{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'social') {
    return (
      <div className="bg-[#FAF7F7] border border-[#E5DADC] p-4 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between text-xs text-[#6B4A4F] mb-3">
          <span className="font-medium inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#590B15]" aria-hidden="true" />
            Channel Mix &amp; Cadence
          </span>
          <span className="font-mono text-[#590B15]">WEEKLY</span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between bg-white border border-[#E5DADC] px-2.5 py-1.5">
            <span className="font-medium">Reels &amp; TikTok</span>
            <span className="font-mono text-[#590B15]">3x / wk</span>
          </div>
          <div className="flex items-center justify-between bg-white border border-[#E5DADC] px-2.5 py-1.5">
            <span className="font-medium">LinkedIn Authority</span>
            <span className="font-mono text-[#590B15]">3x / wk</span>
          </div>
          <div className="flex items-center justify-between bg-white border border-[#E5DADC] px-2.5 py-1.5">
            <span className="font-medium">Stories &amp; Polls</span>
            <span className="font-mono text-[#590B15]">Daily</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'content') {
    return (
      <div className="bg-[#FAF7F7] border border-[#E5DADC] p-4 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between text-xs text-[#6B4A4F] mb-2">
          <span className="font-medium">Editorial Architecture</span>
          <span className="font-mono text-[#590B15]">HUB + SPOKE</span>
        </div>
        <div className="space-y-2">
          <div className="bg-[#590B15] text-white px-3 py-2 text-xs font-medium flex items-center justify-between">
            <span>Core Pillar Landing Page</span>
            <span className="font-mono">CVR 4.8%</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-white border border-[#E5DADC] p-2 text-[#1C1214]">
              Comparison Guide
            </div>
            <div className="bg-white border border-[#E5DADC] p-2 text-[#1C1214]">
              Customer Proof Study
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7F7] border border-[#E5DADC] p-4 flex flex-col justify-between h-full">
      <div className="flex items-center justify-between text-xs text-[#6B4A4F] mb-2">
        <span className="font-medium">Lifecycle Revenue Split</span>
        <span className="font-mono text-[#590B15]">KLAVIYO</span>
      </div>
      <div className="space-y-2 text-xs">
        <div>
          <div className="flex justify-between mb-1">
            <span>Automated Flows</span>
            <span className="font-mono font-semibold text-[#590B15]">22%</span>
          </div>
          <div className="h-2 bg-[#E5DADC] w-full">
            <div className="h-full bg-[#590B15]" style={{ width: '68%' }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1">
            <span>Segmented Campaigns</span>
            <span className="font-mono font-semibold text-[#590B15]">14%</span>
          </div>
          <div className="h-2 bg-[#E5DADC] w-full">
            <div className="h-full bg-[#8C2130]" style={{ width: '44%' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Deterministic architectural QR code visual matching the bottom-right QR card of the template
 */
export const ConsultationQrMatrix: React.FC = () => {
  const size = 21;
  const cells: { x: number; y: number }[] = [];

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) {
        const lr = r < 7 ? r : r - (size - 7);
        const lc = c < 7 ? c : c - (size - 7);
        const onOuter = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const onInner = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (onOuter || onInner) cells.push({ x: c, y: r });
      } else if (r !== 7 && c !== 7) {
        const hash = (r * 31 + c * 17 + r * c) % 7;
        if (hash === 0 || hash === 2 || hash === 5) {
          cells.push({ x: c, y: r });
        }
      }
    }
  }

  return (
    <div className="bg-white border border-[#E5DADC] p-3 inline-flex flex-col items-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-28 h-28 sm:w-32 sm:h-32"
        role="img"
        aria-label="WhatsApp consultation quick connect code"
      >
        <rect width={size} height={size} fill="#FFFFFF" />
        {cells.map((cell, idx) => (
          <rect key={idx} x={cell.x} y={cell.y} width={0.92} height={0.92} fill="#160B0D" />
        ))}
      </svg>
      <span className="mt-2 font-mono text-[10px] tracking-wider uppercase text-[#590B15] flex items-center gap-1">
        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
        WhatsApp Direct
      </span>
    </div>
  );
};
