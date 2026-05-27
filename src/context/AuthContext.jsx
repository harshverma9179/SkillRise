import { useEffect, useState } from 'react';
import {
  auth,
  getUserProfile,
  hasFirebaseConfig,
  loginWithEmail,
  loginWithGoogle,
  onAuthStateChanged,
  registerWithEmail,
  signOut,
  updateStudentProfile
} from '../services/firebase.js';
import { AuthContext } from './auth-context.js';

const PROFILE_STORAGE_KEY = 'skillrise.demo.profile';

const demoProfile = {
  uid: 'demo-student',
  name: 'Future Builder',
  email: 'student@skillrise.demo',
  role: 'admin',
  classLevel: 'Class 10',
  languagePreference: 'Hindi + English',
  streak: 0,
  progress: 0,
  quizScore: 0,
  typingWpm: 0,
  badges: ['Welcome Learner'],
  activities: [],
  courseProgress: {},
  completedLessons: {},
  completedDailyGoals: []
};

function loadStoredProfile() {
  try {
    const stored = localStorage.getItem(PROFILE_STORAGE_KEY);
    return stored ? { ...demoProfile, ...JSON.parse(stored) } : null;
  } catch {
    return null;
  }
}

function saveStoredProfile(profile) {
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
}

function clearStoredProfile() {
  localStorage.removeItem(PROFILE_STORAGE_KEY);
}

function getCourseProgress(completedLessons = {}, courseId, totalLessons = 1) {
  const completedCount = completedLessons[courseId]?.length ?? 0;
  return Math.round((completedCount / Math.max(totalLessons, 1)) * 100);
}

function getOverallProgress(courseProgress = {}, totalCourses = 1) {
  const values = Object.values(courseProgress);
  if (!values.length) return 0;
  const total = values.reduce((sum, value) => sum + value, 0);
  return Math.round(total / Math.max(totalCourses, values.length, 1));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (!hasFirebaseConfig && loadStoredProfile() ? { uid: 'demo-student' } : null));
  const [profile, setProfile] = useState(() => (!hasFirebaseConfig ? loadStoredProfile() : null));
  const [loading, setLoading] = useState(hasFirebaseConfig);

  useEffect(() => {
    if (!auth) return undefined;

    return onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setProfile(currentUser ? await getUserProfile(currentUser.uid) : null);
      setLoading(false);
    });
  }, []);

  function persistProfile(nextProfile) {
    setProfile(nextProfile);
    if (!hasFirebaseConfig) saveStoredProfile(nextProfile);
    if (hasFirebaseConfig && nextProfile?.uid) updateStudentProfile(nextProfile.uid, nextProfile);
    return nextProfile;
  }

  function patchProfile(updater) {
    const nextProfile = typeof updater === 'function' ? updater(profile || demoProfile) : { ...(profile || demoProfile), ...updater };
    return persistProfile(nextProfile);
  }

  const value = {
    user,
    profile,
    loading,
    hasFirebaseConfig,
    updateProfile: patchProfile,
    completeLesson: (courseId, lessonId, lessonTitle = 'New lesson', totalLessons = 1, totalCourses = 1) => {
      patchProfile((current) => {
        const existingLessons = current.completedLessons?.[courseId] ?? [];
        const completedLessons = existingLessons.includes(lessonId)
          ? existingLessons
          : [...existingLessons, lessonId];
        const nextCompletedLessons = {
          ...(current.completedLessons ?? {}),
          [courseId]: completedLessons
        };
          const courseProgress = {
            ...(current.courseProgress ?? {}),
            [courseId]: getCourseProgress(nextCompletedLessons, courseId, totalLessons)
          };
        const activity = `Completed lesson: ${lessonTitle}`;
        const activities = [activity, ...(current.activities ?? []).filter((item) => item !== activity)].slice(0, 8);
        const badges = new Set(current.badges ?? ['Welcome Learner']);
        badges.add('First Lesson Complete');

        return {
          ...current,
          streak: Math.max(current.streak ?? 0, 1),
          progress: getOverallProgress(courseProgress, totalCourses),
          badges: Array.from(badges),
          activities,
          courseProgress,
          completedLessons: nextCompletedLessons
        };
      });
    },
    recordQuizScore: (scorePercent) => {
      patchProfile((current) => {
        const badges = new Set(current.badges ?? ['Welcome Learner']);
        if (scorePercent >= 70) badges.add('Quiz Champ');
        return {
          ...current,
          quizScore: Math.max(current.quizScore ?? 0, scorePercent),
          badges: Array.from(badges),
          activities: [`Scored ${scorePercent}% in beginner quiz`, ...(current.activities ?? [])].slice(0, 8)
        };
      });
    },
    toggleDailyGoal: (goal) => {
      patchProfile((current) => {
        const goals = current.completedDailyGoals ?? [];
        const completedDailyGoals = goals.includes(goal)
          ? goals.filter((item) => item !== goal)
          : [...goals, goal];
        return {
          ...current,
          completedDailyGoals,
          activities: goals.includes(goal)
            ? current.activities ?? []
            : [`Completed daily goal: ${goal}`, ...(current.activities ?? [])].slice(0, 8)
        };
      });
    },
    register: (form) => {
      if (auth) return registerWithEmail(form);
      const newProfile = {
        ...demoProfile,
        name: form.name || 'New Student',
        email: form.email || demoProfile.email,
        classLevel: form.classLevel || demoProfile.classLevel,
        languagePreference: form.languagePreference || demoProfile.languagePreference
      };
      setUser({ uid: 'demo-student' });
      persistProfile(newProfile);
      return Promise.resolve(newProfile);
    },
    login: (form) => {
      if (auth) return loginWithEmail(form);
      const returningProfile = loadStoredProfile() ?? { ...demoProfile, name: 'Demo Student', email: form.email || demoProfile.email };
      setUser({ uid: 'demo-student' });
      persistProfile(returningProfile);
      return Promise.resolve(returningProfile);
    },
    googleLogin: () => {
      if (auth) return loginWithGoogle();
      const returningProfile = loadStoredProfile() ?? demoProfile;
      setUser({ uid: 'demo-student' });
      persistProfile(returningProfile);
      return Promise.resolve(returningProfile);
    },
    logout: () => {
      if (auth) return signOut(auth);
      setUser(null);
      setProfile(null);
      clearStoredProfile();
      return Promise.resolve();
    }
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
