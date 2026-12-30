import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  studioTheme: StudioTheme;
}

export const Accordion: React.FC<AccordionProps> = ({ items, studioTheme }) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isLight = studioTheme === 'light';

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition ${
              isLight
                ? 'border-black/10 bg-white'
                : 'border-white/10 bg-[#0d0f15]'
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-medium">{item.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                className={`border-t px-5 pb-4 pt-3 text-xs leading-relaxed ${
                  isLight
                    ? 'border-black/5 text-zinc-600'
                    : 'border-white/5 text-zinc-400'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
