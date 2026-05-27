import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, PlayCircle, Sparkles } from 'lucide-react';
import HeroVisual from '../components/landing/HeroVisual.jsx';
import Logo from '../components/layout/Logo.jsx';
import Button from '../components/ui/Button.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import { brand, faq, features, roadmap, strugglePoints, testimonials } from '../data/content.js';

export default function Landing() {
  return (
    <div className="neo-bg min-h-screen overflow-hidden text-[#111111]">
      <div className="fixed inset-0 -z-10 neo-bg" />
      <div className="animated-grid fixed inset-0 -z-10 opacity-70" />

      <header className="page-pad sticky top-0 z-40 border-b-2 border-[#111111] bg-[#bfe5df]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm font-semibold text-white/68 md:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#roadmap" className="hover:text-white">Roadmaps</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <Button to="/auth" className="min-h-10 px-4 py-2" icon={ArrowRight}>Start free</Button>
        </div>
      </header>

      <main>
        <section className="page-pad">
          <div className="section grid min-h-[calc(100vh-4rem)] items-center gap-12 pb-10 pt-12 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-4 py-2 text-sm font-bold text-mint">
                <Sparkles className="h-4 w-4" />
                Made for class 9+ beginners from every region
              </div>
              <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
                Learn Coding & AI From Zero
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                A beginner-safe platform that teaches computer basics, programming, AI tools, projects, and career skills with simple guidance in Hindi and English.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/auth" icon={ArrowRight}>Create student account</Button>
                <Button to="/courses" variant="secondary" icon={PlayCircle}>View demo lessons</Button>
              </div>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {['No computer fear', 'Build real projects', 'AI mentor support'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-bold text-white/70">
                    <CheckCircle2 className="h-4 w-4 text-mint" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
            <HeroVisual />
          </div>
        </section>

        <section id="features" className="page-pad">
          <div className="section">
            <SectionHeading
              eyebrow="Learning that feels safe"
              title="Every screen guides the student to the next small win"
              text="The experience avoids jargon, supports slow internet and mobile devices, and turns theory into practical action."
              align="center"
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
            </div>
          </div>
        </section>

        <section className="page-pad">
          <div className="section grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Why students struggle"
              title="The platform starts where confidence is actually built"
              text="Students from theory-based systems often need safety, clarity, and practice before advanced coding."
            />
            <div className="grid gap-3">
              {strugglePoints.map((point, index) => (
                <div key={point} className="glass flex items-center gap-4 rounded-lg p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-coral/14 text-sm font-extrabold text-coral">{index + 1}</span>
                  <p className="font-semibold text-white/78">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="roadmap" className="page-pad">
          <div className="section">
            <SectionHeading
              eyebrow="Career clarity"
              title="Future-ready paths without confusion"
              text="Students can explore career directions through staged learning and practical projects."
              align="center"
            />
            <div className="mt-10 grid gap-4 lg:grid-cols-5">
              {roadmap.map(({ title, icon: Icon, tone, beginner }) => (
                <article key={title} className={`rounded-lg border border-white/10 bg-gradient-to-br ${tone} p-5 backdrop-blur-xl`}>
                  <Icon className="h-7 w-7 text-mint" />
                  <h3 className="mt-5 text-lg font-extrabold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/66">{beginner}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-pad">
          <div className="section">
            <SectionHeading eyebrow="Student voices" title="Small wins become real confidence" align="center" />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((item) => (
                <blockquote key={item.name} className="glass rounded-lg p-5">
                  <p className="text-base leading-7 text-white/76">"{item.text}"</p>
                  <footer className="mt-5 text-sm font-bold text-mint">{item.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="page-pad">
          <div className="section">
            <SectionHeading eyebrow="FAQ" title="Simple answers for students, parents, and teachers" align="center" />
            <div className="mx-auto mt-10 grid max-w-4xl gap-3">
              {faq.map((item) => (
                <details key={item.q} className="glass rounded-lg p-5">
                  <summary className="cursor-pointer text-base font-bold text-white">{item.q}</summary>
                  <p className="mt-3 text-sm leading-6 text-white/66">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="page-pad border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-3">
            {brand.nameIdeas.map((name) => (
              <span key={name} className="rounded-full bg-white/8 px-3 py-1 text-xs font-bold text-white/58">{name}</span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-white/56">
            <BookOpen className="h-4 w-4 text-mint" />
            Built for public launch readiness
          </div>
        </div>
      </footer>
    </div>
  );
}
