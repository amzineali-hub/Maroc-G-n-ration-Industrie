import { type Lang } from '../config/siteConfig';

interface PromoBadgeProps {
  lang: Lang;
  onOpenQuote: () => void;
}

export function PromoBadge({ lang, onOpenQuote }: PromoBadgeProps) {
  const label =
    lang === 'ar'
      ? 'تخفيض 10% على جميع المعدات — اطلب عرض السعر'
      : 'Remise 10 % sur tout le matériel — Demander un devis';

  return (
    <div className="fixed top-2 start-[104px] z-[60] sm:top-auto sm:bottom-4 sm:start-4 sm:z-40 lg:start-5 print:hidden select-none">
      <div className="relative">
        <button
          type="button"
          onClick={onOpenQuote}
          title={label}
          aria-label={label}
          className="block cursor-pointer transition-transform duration-200 hover:-translate-y-1.5 hover:scale-105 active:translate-y-0.5 focus:outline-none"
        >
          <img
            src="/assets/remise-10.png"
            alt="Remise 10 % sur tout le matériel"
            className="w-[52px] sm:w-[112px] lg:w-[132px] h-auto block drop-shadow-[0_5px_0_rgba(146,64,14,0.95)] drop-shadow-[0_12px_20px_rgba(0,0,0,0.38)]"
          />
        </button>
      </div>
    </div>
  );
}
