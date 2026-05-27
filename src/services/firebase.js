import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getFirestore,
  serverTimestamp,
  setDoc
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
const app = hasFirebaseConfig ? initializeApp(firebaseConfig) : null;

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
export const usersCollection = db ? collection(db, 'users') : null;
export const googleProvider = new GoogleAuthProvider();
export { hasFirebaseConfig, onAuthStateChanged, signOut };

export async function createStudentProfile(user, overrides = {}) {
  if (!db || !user) return null;

  const profile = {
    uid: user.uid,
    name: user.displayName || overrides.name || 'New Student',
    email: user.email,
    role: overrides.role || 'student',
    classLevel: overrides.classLevel || 'Class 9+',
    languagePreference: overrides.languagePreference || 'Hindi + English',
    streak: 0,
    progress: 0,
    quizScore: 0,
    typingWpm: 0,
    badges: ['Welcome Learner'],
    activities: [],
    courseProgress: {},
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  };

  await setDoc(doc(db, 'users', user.uid), profile, { merge: true });
  return profile;
}

export async function registerWithEmail({ name, email, password, classLevel, languagePreference }) {
  if (!auth) throw new Error('Firebase is not configured. Add your .env values first.');
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName: name });
  return createStudentProfile(credential.user, { name, classLevel, languagePreference });
}

export async function loginWithEmail({ email, password }) {
  if (!auth) throw new Error('Firebase is not configured. Add your .env values first.');
  return signInWithEmailAndPassword(auth, email, password);
}

export async function loginWithGoogle() {
  if (!auth) throw new Error('Firebase is not configured. Add your .env values first.');
  const credential = await signInWithPopup(auth, googleProvider);
  const existing = await getDoc(doc(db, 'users', credential.user.uid));
  if (!existing.exists()) {
    await createStudentProfile(credential.user);
  }
  return credential;
}

export async function getUserProfile(uid) {
  if (!db || !uid) return null;
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.exists() ? snapshot.data() : null;
}

export async function updateStudentProfile(uid, updates) {
  if (!db || !uid) return null;
  await setDoc(
    doc(db, 'users', uid),
    {
      ...updates,
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
  return updates;
}
