'use client';

interface PaymentLogoProps {
  method: string;
}

function Chip({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`h-10 w-full flex items-center justify-center rounded-lg ${className}`}>
      {children}
    </div>
  );
}

function AppleLogo() {
  return (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 21h16M4 18h16M6 18v-8M10 18v-8M14 18v-8M18 18v-8M3 10L12 4l9 6" /></svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  );
}

export default function PaymentLogo({ method }: PaymentLogoProps) {
  switch (method) {
    case 'Cash App':
      return (
        <Chip className="bg-[#00D632]">
          <span className="text-white font-black text-2xl leading-none">$</span>
        </Chip>
      );
    case 'PayPal':
      return (
        <Chip className="bg-white border border-slate-200">
          <span className="text-[#003087] italic font-bold text-xl leading-none tracking-tight">
            Pay<span className="text-[#009cde]">Pal</span>
          </span>
        </Chip>
      );
    case 'Venmo':
      return (
        <Chip className="bg-white border border-slate-200">
          <span className="text-[#008CFF] italic font-semibold text-2xl leading-none font-serif">Venmo</span>
        </Chip>
      );
    case 'Zelle':
      return (
        <Chip className="bg-white border border-slate-200">
          <span className="text-[#6D1ED4] font-black text-2xl leading-none lowercase tracking-tight">zelle</span>
        </Chip>
      );
    case 'Bitcoin':
      return (
        <Chip className="bg-[#F7931A]">
          <span className="text-white font-black text-2xl leading-none">&#8383;</span>
        </Chip>
      );
    case 'Apple Pay':
      return (
        <Chip className="bg-slate-900">
          <span className="flex items-center gap-1 text-white">
            <AppleLogo />
            <span className="text-base font-semibold leading-none">Pay</span>
          </span>
        </Chip>
      );
    case 'Chime':
      return (
        <Chip className="bg-white border border-slate-200">
          <span className="text-slate-900 font-bold text-2xl leading-none lowercase tracking-tight">chime</span>
        </Chip>
      );
    case 'Bank Transfer':
      return (
        <Chip className="bg-slate-700">
          <span className="flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-wide leading-none">
            <BankIcon /> Bank
          </span>
        </Chip>
      );
    case 'Cryptocurrency (General)':
      return (
        <Chip className="bg-amber-400">
          <span className="flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-wide leading-none">
            <span className="font-black text-base">&#8383;</span> Crypto
          </span>
        </Chip>
      );
    case 'Wire Transfer':
      return (
        <Chip className="bg-blue-600">
          <span className="flex items-center gap-1.5 text-white text-xs font-semibold uppercase tracking-wide leading-none">
            <GlobeIcon /> Wire
          </span>
        </Chip>
      );
    default:
      return (
        <Chip className="bg-slate-100 border border-slate-200">
          <span className="text-slate-700 text-xs font-semibold text-center leading-tight">{method}</span>
        </Chip>
      );
  }
}
