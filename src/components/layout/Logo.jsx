import { Sparkles } from 'lucide-react';
import { brand } from '../../data/content.js';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-10 w-10 place-items-center rounded-lg border-2 border-[#111111] bg-[#2b5d61] text-[#bff5eb] shadow-[3px_3px_0_#111111]">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </div>
      <div>
        <p className="text-base font-extrabold leading-none text-white">{brand.name}</p>
        <p className="mt-1 text-[11px] font-semibold text-white/50">{brand.tagline}</p>
      </div>
    </div>
  );
}
