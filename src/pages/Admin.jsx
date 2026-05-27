import { BarChart3, Plus, Save } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/ui/Button.jsx';
import FeatureCard from '../components/ui/FeatureCard.jsx';
import { adminCards } from '../data/content.js';
import { useContent } from '../hooks/useContent.js';

const initialForm = {
  courseTitle: '',
  lessonTitle: '',
  videoUrl: '',
  estimatedMinutes: '',
  level: 'Beginner',
  language: 'Hindi + English',
  notes: ''
};

export default function Admin() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const { courses, upsertLesson, resetContent } = useContent();
  const totalLessons = courses.reduce((sum, course) => sum + (course.lessonItems?.length ?? 0), 0);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const lesson = upsertLesson(form);
    if (!lesson) {
      setMessage('Add course title and lesson title first.');
      return;
    }
    setMessage(`Saved lesson: ${lesson.title}`);
    setForm(initialForm);
  }

  return (
    <div className="space-y-5">
      <div className="glass rounded-2xl p-5 sm:p-7">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-mint">Admin panel</p>
        <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Manage courses, lessons, quizzes, and student progress</h1>
        <p className="mt-3 max-w-3xl text-white/66">This dashboard is designed for teachers, mentors, and institute admins who need simple content operations without technical clutter.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {adminCards.map((card) => <FeatureCard key={card.title} {...card} />)}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <form className="glass rounded-2xl p-5" onSubmit={handleSubmit}>
          <h2 className="mb-5 text-xl font-extrabold text-white">Create lesson</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-white/68">Course title</span>
              <input className="focus-ring w-full rounded-lg px-4 py-3" name="courseTitle" value={form.courseTitle} onChange={updateField} placeholder="Example: Python From Zero" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-white/68">Lesson title</span>
              <input className="focus-ring w-full rounded-lg px-4 py-3" name="lessonTitle" value={form.lessonTitle} onChange={updateField} placeholder="Example: What is Python?" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-white/68">Video URL</span>
              <input className="focus-ring w-full rounded-lg px-4 py-3" name="videoUrl" value={form.videoUrl} onChange={updateField} placeholder="https://..." />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-white/68">Estimated minutes</span>
              <input className="focus-ring w-full rounded-lg px-4 py-3" name="estimatedMinutes" value={form.estimatedMinutes} onChange={updateField} placeholder="12" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-white/68">Level</span>
              <select className="focus-ring w-full rounded-lg px-4 py-3" name="level" value={form.level} onChange={updateField}>
                {['Absolute beginner', 'Beginner', 'Intermediate', 'Advanced'].map((level) => <option key={level}>{level}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-white/68">Language</span>
              <select className="focus-ring w-full rounded-lg px-4 py-3" name="language" value={form.language} onChange={updateField}>
                {['Hindi + English', 'Hindi first', 'Simple English'].map((language) => <option key={language}>{language}</option>)}
              </select>
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold text-white/68">Beginner notes</span>
            <textarea className="focus-ring min-h-32 w-full rounded-lg px-4 py-3" name="notes" value={form.notes} onChange={updateField} placeholder="Write simple notes in Hindi + English..." />
          </label>
          {message ? <p className="mt-4 rounded-lg border-2 border-[#111111] bg-[#bfe5df] p-3 text-sm font-bold">{message}</p> : null}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button type="submit" icon={Save}>Save lesson</Button>
            <Button type="button" variant="secondary" icon={Plus}>Add quiz question</Button>
            <Button type="button" variant="ghost" onClick={resetContent}>Reset demo content</Button>
          </div>
        </form>

        <aside className="glass rounded-2xl p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-white"><BarChart3 className="h-5 w-5 text-mint" /> Student tracking</h2>
          {[
            ['Published courses', courses.length],
            ['Total lessons', totalLessons],
            ['Local content mode', 'On'],
            ['Firestore sync', 'Next']
          ].map(([label, value]) => (
            <div key={label} className="mb-3 rounded-lg bg-white/7 p-4">
              <p className="text-sm font-bold text-white/48">{label}</p>
              <p className="mt-1 text-2xl font-extrabold text-white">{value}</p>
            </div>
          ))}
        </aside>
      </div>

      <div className="glass rounded-2xl p-5">
        <h2 className="text-xl font-extrabold text-white">Content library</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((course) => (
            <article key={course.id} className={`rounded-lg border-2 border-[#111111] bg-gradient-to-br ${course.gradient} p-4 shadow-[4px_4px_0_#111111]`}>
              <h3 className="font-extrabold">{course.title}</h3>
              <p className="mt-1 text-sm font-semibold">{course.level} • {course.language}</p>
              <p className="mt-3 text-sm">{course.lessonItems?.length ?? 0} lessons</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
