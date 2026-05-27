import { useState } from 'react';
import { courses as seedCourses, lessons as seedLessons } from '../data/content.js';
import { ContentContext } from './content-context.js';

const CONTENT_STORAGE_KEY = 'skillrise.demo.content';

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function getSeedContent() {
  return seedCourses.map((course, index) => ({
    ...course,
    description: index === 0 ? 'Start with computer basics, typing confidence, and your first web skills.' : 'A guided beginner path with simple projects.',
    duration: '08:30',
    videoUrl: '',
    notes:
      index === 0
        ? 'HTML is the structure of a webpage. Think of it like the skeleton of a house before paint and decoration.'
        : 'Follow each small step, practice once, and mark the lesson complete when you understand it.',
    lessonItems: index === 0 ? seedLessons : []
  }));
}

function loadContent() {
  try {
    const stored = localStorage.getItem(CONTENT_STORAGE_KEY);
    return stored ? JSON.parse(stored) : getSeedContent();
  } catch {
    return getSeedContent();
  }
}

function saveContent(courses) {
  localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(courses));
}

export function ContentProvider({ children }) {
  const [courses, setCourses] = useState(loadContent);

  function persist(nextCourses) {
    setCourses(nextCourses);
    saveContent(nextCourses);
  }

  function upsertLesson(form) {
    const courseTitle = form.courseTitle.trim();
    const lessonTitle = form.lessonTitle.trim();
    if (!courseTitle || !lessonTitle) return null;

    const courseId = slugify(courseTitle);
    const lessonId = `${courseId}_${slugify(lessonTitle)}_${Date.now()}`;
    const lesson = {
      id: lessonId,
      title: lessonTitle,
      videoUrl: form.videoUrl.trim(),
      duration: form.estimatedMinutes ? `${form.estimatedMinutes} min` : '08:00',
      notes: form.notes.trim() || 'Beginner notes will appear here.',
      language: form.language,
      createdAt: new Date().toISOString()
    };

    const existingCourse = courses.find((course) => course.id === courseId);
    const nextCourses = existingCourse
      ? courses.map((course) =>
          course.id === courseId
            ? {
                ...course,
                lessons: (course.lessonItems?.length ?? 0) + 1,
                lessonItems: [...(course.lessonItems ?? []), lesson],
                duration: lesson.duration,
                videoUrl: lesson.videoUrl,
                notes: lesson.notes
              }
            : course
        )
      : [
          ...courses,
          {
            id: courseId,
            title: courseTitle,
            level: form.level,
            lessons: 1,
            language: form.language,
            badge: 'New',
            gradient: 'from-[#fff1b8] to-[#fff1b8]',
            description: 'Admin-created course ready for students.',
            duration: lesson.duration,
            videoUrl: lesson.videoUrl,
            notes: lesson.notes,
            lessonItems: [lesson]
          }
        ];

    persist(nextCourses);
    return lesson;
  }

  function resetContent() {
    persist(getSeedContent());
  }

  const value = {
    courses,
    upsertLesson,
    resetContent
  };

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
