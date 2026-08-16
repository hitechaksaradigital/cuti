import type { SummaryCard } from '../../types';
import { StatusBadge } from './StatusBadge';

interface SummaryCardProps {
  card: SummaryCard;
}

export function SummaryCardComponent({ card }: SummaryCardProps) {
  const hasAccentIcon = Boolean(card.icon);

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-[#E5D8A0] card-shadow p-card-padding flex flex-col justify-between relative overflow-hidden group">
      {hasAccentIcon && (
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <span
            className={`material-symbols-outlined text-[64px] ${card.accentColor}`}
          >
            {card.icon}
          </span>
        </div>
      )}
      <div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-1 relative z-10">
          {card.title}
        </h3>
        <p className="text-on-surface-variant text-sm relative z-10">
          {card.subtitle}
        </p>
      </div>
      <div className="mt-6 flex items-end justify-between relative z-10">
        <div className={`font-display-lg text-display-lg ${card.accentColor} leading-none`}>
          {card.value}
          {card.valueSuffix && (
            <span className="text-body-lg text-on-surface-variant ml-2 font-normal">
              {card.valueSuffix}
            </span>
          )}
        </div>
        {card.badgeText && <StatusBadge text={card.badgeText} className={card.badgeColor} />}
      </div>
    </div>
  );
}
