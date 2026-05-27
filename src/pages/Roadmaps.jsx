import { roadmap } from '../data/content.js';

export default function Roadmaps() {
  return (
    <div>
      <div className="glass rounded-2xl p-5 sm:p-7">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-mint">Career roadmaps</p>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Choose a path when you are ready</h1>
        <p className="mt-3 max-w-3xl text-white/66">Each path is broken into beginner, intermediate, advanced, and project milestones so students never feel lost.</p>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {roadmap.map(({ title, icon: Icon, tone, beginner, intermediate, advanced, projects }) => (
          <article key={title} className={`rounded-2xl border border-white/10 bg-gradient-to-br ${tone} p-5 backdrop-blur-xl`}>
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-white/12 text-mint">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">{title}</h2>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[['Beginner', beginner], ['Intermediate', intermediate], ['Advanced', advanced]].map(([label, text]) => (
                <div key={label} className="rounded-lg bg-white/8 p-4">
                  <p className="text-sm font-extrabold text-mint">{label}</p>
                  <p className="mt-2 text-sm leading-6 text-white/68">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-white/8 p-4">
              <p className="mb-3 text-sm font-extrabold text-white">Projects to build</p>
              <div className="flex flex-wrap gap-2">
                {projects.map((project) => (
                  <span key={project} className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/68">{project}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
