import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

const FAQ_ITEMS = [
  {
    id: 'faq-safe',
    question: 'Is my payment safe?',
    answer: 'Payments are demo only, so no real money moves.',
  },
  {
    id: 'faq-goal',
    question: 'What if a goal is missed?',
    answer: 'Demo totals stay saved locally in your browser.',
  },
  {
    id: 'faq-who',
    question: 'Who can start a campaign?',
    answer: 'Any university student or team in Pakistan can launch one.',
  },
  {
    id: 'faq-cost',
    question: 'How much does it cost?',
    answer: 'Himmat is free to use in demo mode.',
  },
];

export function HowItWorksPage() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  function toggleFaq(id: string) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      <section aria-label="FAQ" className="bg-white rounded-xl border border-[#E5E7EB] divide-y divide-[#E5E7EB] overflow-hidden">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openFaqId === item.id;
          const panelId = `${item.id}-panel`;
          const buttonId = `${item.id}-button`;

          return (
            <div key={item.id}>
              <h2>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 min-h-[48px] px-4 py-3 text-left text-[14px] font-medium text-[#111827] hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={17}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className={`shrink-0 text-[#6B7280] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#111827]' : ''
                    }`}
                  />
                </button>
              </h2>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-4 pb-4 pt-3 text-[14px] leading-[1.5] text-[#6B7280] border-t border-[#E5E7EB]"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <div className="flex flex-col items-center gap-2">
        <Link to="/explore" className="btn-primary w-full">
          <span>Explore</span>
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
        <Link
          to="/start"
          className="inline-flex items-center justify-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] underline underline-offset-4"
        >
          Start campaign
        </Link>
      </div>
    </div>
  );
}
