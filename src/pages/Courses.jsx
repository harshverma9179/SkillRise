import { CheckCircle2, Languages, Play, StickyNote, Video } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/ui/Button.jsx';
import ProgressBar from '../components/ui/ProgressBar.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useContent } from '../hooks/useContent.js';

export default function Courses() {
  const { profile, completeLesson } = useAuth();
  const { courses } = useContent();
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const activeCourse = courses.find((course) => course.id === selectedCourseId) ?? courses[0];
  const activeLessons = activeCourse?.lessonItems ?? [];
  const activeLesson = activeLessons.find((lesson) => lesson.id === selectedLessonId) ?? activeLessons[0];
  const completedLessons = profile?.completedLessons?.[activeCourse?.id] ?? [];
  const activeProgress = profile?.courseProgress?.[activeCourse?.id] ?? 0;

  if (!activeCourse) {
    return (
      <div className="glass rounded-2xl p-6">
        <h1 className="text-2xl font-extrabold text-white">No courses yet</h1>
        <p className="mt-2 text-white/62">Ask an admin to create the first course.</p>
        <Button to="/admin" className="mt-5">Go to admin</Button>
      </div>
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[360px_1fr]">
      <aside className="glass rounded-2xl p-5">
        <h1 className="text-2xl font-extrabold text-white">Courses</h1>
        <p className="mt-2 text-sm leading-6 text-white/62">Start with basics, then build confidence through guided projects.</p>
        <div className="mt-5 grid gap-4">
          {courses.map((course) => (
            <button
              type="button"
              key={course.id}
              onClick={() => {
                setSelectedCourseId(course.id);
                setSelectedLessonId(course.lessonItems?.[0]?.id ?? null);
              }}
              className={`focus-ring rounded-lg border-2 border-[#111111] bg-gradient-to-br ${course.gradient} p-4 text-left shadow-[4px_4px_0_#111111] transition hover:-translate-x-0.5 hover:-translate-y-0.5 ${
                activeCourse.id === course.id ? 'outline outline-4 outline-[#ffd86b]' : ''
              }`}
            >
              <h2 className="font-extrabold text-white">{course.title}</h2>
              <p className="mb-3 mt-1 text-sm text-white/58">{course.level} • {course.language}</p>
              <ProgressBar value={profile?.courseProgress?.[course.id] ?? 0} label={course.badge} />
            </button>
          ))}
        </div>
      </aside>

      <section className="space-y-5">
        <div className="glass overflow-hidden rounded-2xl">
          <div className="grid min-h-[320px] place-items-center border-b-2 border-[#111111] bg-[#c9e9fb] p-6 text-center">
            <div>
              <button className="focus-ring mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-[#111111] bg-[#ffd86b] text-[#111111] shadow-[4px_4px_0_#111111]" aria-label="Play lesson">
                <Play className="ml-1 h-9 w-9 fill-current" />
              </button>
              <h2 className="mt-6 text-3xl font-extrabold text-white">{activeLesson?.title ?? activeCourse.title}</h2>
              <p className="mx-auto mt-3 max-w-xl text-white/66">{activeCourse.description || 'Video UI placeholder for YouTube, Vimeo, or Firebase Storage content.'}</p>
              {activeLesson?.videoUrl ? (
                <a href={activeLesson.videoUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-lg border-2 border-[#111111] bg-[#fffdf6] px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#111111]">
                  <Video className="h-4 w-4" />
                  Open video
                </a>
              ) : null}
            </div>
          </div>
          <div className="grid gap-4 p-5 md:grid-cols-3">
            <div className="rounded-lg bg-white/7 p-4">
              <p className="text-sm font-bold text-white/50">Duration</p>
              <p className="mt-1 text-lg font-extrabold text-white">{activeLesson?.duration || activeCourse.duration || '08:30'}</p>
            </div>
            <div className="rounded-lg bg-white/7 p-4">
              <p className="text-sm font-bold text-white/50">Language</p>
              <p className="mt-1 flex items-center gap-2 text-lg font-extrabold text-white"><Languages className="h-5 w-5 text-mint" /> {activeLesson?.language || activeCourse.language}</p>
            </div>
            <div className="rounded-lg bg-white/7 p-4">
              <p className="text-sm font-bold text-white/50">Completion</p>
              <p className="mt-1 text-lg font-extrabold text-white">{activeProgress}%</p>
            </div>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="glass rounded-2xl p-5">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-white"><StickyNote className="h-5 w-5 text-mint" /> Beginner notes</h2>
            <div className="space-y-4 text-sm leading-7 text-white/68">
              <p>{activeLesson?.notes || activeCourse.notes}</p>
              <p>Today's task: create one card with your name, class, and one skill you want to learn.</p>
              <p>Hindi placeholder: HTML page ka basic structure banata hai. CSS usko beautiful banata hai.</p>
            </div>
            <Button to="/playground" className="mt-5">Practice this lesson</Button>
          </div>

          <div className="glass rounded-2xl p-5">
            <h2 className="text-xl font-extrabold text-white">Lesson checklist</h2>
            <div className="mt-4 grid gap-3">
              {activeLessons.length ? activeLessons.map((lesson) => (
                <label
                  key={lesson.id}
                  className={`flex items-center gap-3 rounded-lg border-2 border-[#111111] p-3 text-sm font-semibold text-white/72 ${
                    activeLesson?.id === lesson.id ? 'bg-[#ffd86b]' : 'bg-white/7'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={completedLessons.includes(lesson.id)}
                    onChange={() => completeLesson(activeCourse.id, lesson.id, lesson.title, activeLessons.length, courses.length)}
                    className="h-4 w-4 accent-mint"
                  />
                  <button type="button" className="flex-1 text-left font-bold" onClick={() => setSelectedLessonId(lesson.id)}>
                    {lesson.title}
                  </button>
                </label>
              )) : (
                <div className="rounded-lg border-2 border-[#111111] bg-[#fff1b8] p-4 text-sm font-bold">
                  No lessons in this course yet. Add the first lesson from Admin.
                </div>
              )}
            </div>
            <div className="mt-5 rounded-lg bg-mint/10 p-4 text-sm leading-6 text-mint">
              <CheckCircle2 className="mb-2 h-5 w-5" />
              Your completed lessons now update dashboard progress, streak, badges, and recent activity.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
