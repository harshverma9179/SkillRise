import { BadgeCheck, Bot, CheckCircle2, FileQuestion, Flame, Keyboard, LayoutDashboard, Quote, Target, Zap } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { courses } from '../data/content.js';

export default function Dashboard() {
  const { profile, toggleDailyGoal } = useAuth();
  const progress = profile?.progress ?? 0;
  const streak = profile?.streak ?? 0;
  const badges = profile?.badges?.length ?? 0;
  const quizScore = profile?.quizScore ?? 0;
  const typingWpm = profile?.typingWpm ?? 0;
  const recentActivities = profile?.activities?.length ? profile.activities : [];
  const completedDailyGoals = profile?.completedDailyGoals ?? [];
  const streakLabel = `${streak} ${streak === 1 ? 'day' : 'days'}`;
  const stats = [
    { label: 'Course progress', value: `${progress}%`, icon: LayoutDashboard },
    { label: 'Learning streak', value: streakLabel, icon: Zap },
    { label: 'Badges earned', value: badges, icon: BadgeCheck },
    { label: 'Quiz score', value: `${quizScore}%`, icon: FileQuestion }
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="space-y-5">
        <div className="glass rounded-2xl p-5 sm:p-7">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-mint">Welcome back</p>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Namaste, {profile?.name || 'Future Builder'}</h1>
          <p className="mt-3 max-w-2xl text-white/66">
            Today we keep it simple: one lesson, one practice task, and one small project step. No pressure, just progress.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button to="/courses">Continue learning</Button>
            <Button to="/mentor" variant="secondary" icon={Bot}>Ask AI mentor</Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => <FeatureCard key={stat.label} title={stat.value} text={stat.label} icon={stat.icon} />)}
        </div>

        <div className="grid gap-5 xl:grid-cols-2">
          <div className="glass rounded-2xl p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-white">Recommended courses</h2>
              <span className="rounded-full bg-mint/12 px-3 py-1 text-xs font-bold text-mint">Start anytime</span>
            </div>
            <div className="grid gap-4">
              {courses.map((course) => (
                <article key={course.title} className={`rounded-lg border border-white/10 bg-gradient-to-br ${course.gradient} p-4`}>
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-extrabold text-white">{course.title}</h3>
                      <p className="mt-1 text-sm text-white/60">{course.level} • {course.language}</p>
                    </div>
                    <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-bold text-white/70">{course.badge}</span>
                  </div>
                  <ProgressBar value={profile?.courseProgress?.[course.id] ?? 0} label={`${course.lessons} lessons`} />
                </article>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl p-5">
            <h2 className="text-xl font-extrabold text-white">Recent activity</h2>
            <div className="mt-5 grid gap-3">
              {recentActivities.length ? recentActivities.map((activity) => (
                <div key={activity} className="flex items-center gap-3 rounded-lg bg-white/7 p-3 text-sm font-semibold text-white/70">
                  <CheckCircle2 className="h-4 w-4 text-mint" />
                  {activity}
                </div>
              )) : (
                <div className="rounded-lg bg-white/7 p-4 text-sm leading-6 text-white/62">
                  No activity yet. Complete your first lesson and it will appear here.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-coral/14 text-coral">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-extrabold text-white">Coding streak</h2>
              <p className="text-sm text-white/58">{streakLabel} strong</p>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 14 }).map((_, index) => (
              <div key={index} className={`aspect-square rounded-md ${index < streak ? 'bg-mint' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="mb-4 flex items-center gap-2 font-extrabold text-white">
            <Target className="h-5 w-5 text-mint" />
            Daily goals
          </h2>
          {['Watch one 8-minute lesson', 'Run code once', 'Ask one doubt', 'Review 5 typing words'].map((goal) => (
            <label key={goal} className="mb-3 flex items-center gap-3 rounded-lg bg-white/7 p-3 text-sm font-semibold text-white/72">
              <input
                type="checkbox"
                checked={completedDailyGoals.includes(goal)}
                onChange={() => toggleDailyGoal(goal)}
                className="h-4 w-4 accent-mint"
              />
              {goal}
            </label>
          ))}
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="mb-4 flex items-center gap-2 font-extrabold text-white">
            <Keyboard className="h-5 w-5 text-cyan" />
            Typing speed
          </h2>
          <div className="rounded-lg bg-white/7 p-4 text-center">
            <p className="text-4xl font-extrabold text-white">{typingWpm} WPM</p>
            <p className="mt-1 text-sm text-white/58">Goal: 35 WPM</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="mb-3 flex items-center gap-2 font-extrabold text-white">
            <Quote className="h-5 w-5 text-amber" />
            Motivation
          </h2>
          <p className="text-sm leading-6 text-white/68">You do not need to be fast. You only need to return tomorrow.</p>
        </div>
      </aside>
    </div>
  );
}
