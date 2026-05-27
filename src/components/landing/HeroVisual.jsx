import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Flame, MessageCircle, Play } from 'lucide-react';

export default function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative mx-auto w-full max-w-lg"
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-mint/18 via-cyan/12 to-coral/12 blur-3xl" />
      <div className="glass relative overflow-hidden rounded-2xl p-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint">Student cockpit</p>
            <h3 className="mt-1 text-xl font-extrabold text-white">Today&apos;s guided plan</h3>
          </div>
          <div className="rounded-lg bg-amber/15 px-3 py-2 text-sm font-bold text-amber">12 day streak</div>
        </div>
        <div className="grid gap-3">
          {[
            ['Watch', 'What is HTML?', Play, 'Done'],
            ['Build', 'My first web card', Code2, '25 min'],
            ['Ask', 'Explain in Hindi', MessageCircle, 'AI'],
            ['Practice', 'Typing warmup', Flame, '5 min']
          ].map(([type, title, Icon, status], index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + index * 0.08 }}
              className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.055] p-3"
            >
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-mint/12 text-mint">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-white/46">{type}</p>
                <p className="truncate text-sm font-bold text-white">{title}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/70">{status}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-gradient-to-r from-mint/18 to-cyan/14 p-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <CheckCircle2 className="h-4 w-4 text-mint" />
            Confidence level rising
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/12">
            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-mint to-cyan" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
