# SkillRise AI

A modern educational platform for class 9+ students learning computers, programming, AI, and future tech skills from absolute beginner level.

## Brand

- Platform name: SkillRise AI
- Tagline: From zero confidence to future-ready skills.
- Logo concept: A rising signal mark shaped like an open book, with a soft mint-blue glow for growth and technology.
- Alternate names: CodeSaathi, FuturePath Labs, NayiTech Academy, ZeroToBuild
- Palette: Deep Ink `#071014`, Orbit Navy `#09131F`, Learning Mint `#5EF3B4`, AI Cyan `#55D7FF`, Warm Coral `#FF7A6B`, Badge Amber `#FFD166`

## Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- Firebase Authentication
- Firestore Database
- Lucide icons

## Folder Structure

```txt
src/
  components/
    landing/
    layout/
    ui/
  context/
  data/
  pages/
  services/
  styles/
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a Firebase project and enable:

- Email/password Authentication
- Google Authentication
- Firestore Database

3. Copy environment variables:

```bash
cp .env.example .env
```

4. Add your Firebase web app values to `.env`.

5. Start development:

```bash
npm run dev
```

## Firestore Collections

Recommended production collections:

```txt
users/{uid}
  name, email, role, classLevel, languagePreference, streak, progress, badges

courses/{courseId}
  title, level, language, description, thumbnailUrl, order, published

courses/{courseId}/lessons/{lessonId}
  title, videoUrl, notes, duration, practicePrompt, order

lessonProgress/{progressId}
  uid, courseId, lessonId, completed, completedAt, score

quizzes/{quizId}
  courseId, lessonId, title, difficulty

quizzes/{quizId}/questions/{questionId}
  question, options, answer, hint

activities/{activityId}
  uid, type, label, createdAt
```

## Firebase Security Rules Starter

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() {
      return request.auth != null;
    }

    function isAdmin() {
      return signedIn() &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /users/{uid} {
      allow read, update: if signedIn() && request.auth.uid == uid;
      allow create: if signedIn() && request.auth.uid == uid;
      allow read, write: if isAdmin();
    }

    match /courses/{courseId} {
      allow read: if signedIn();
      allow write: if isAdmin();
      match /lessons/{lessonId} {
        allow read: if signedIn();
        allow write: if isAdmin();
      }
    }

    match /lessonProgress/{progressId} {
      allow read, write: if signedIn() && request.resource.data.uid == request.auth.uid;
      allow read: if isAdmin();
    }

    match /quizzes/{quizId} {
      allow read: if signedIn();
      allow write: if isAdmin();
      match /questions/{questionId} {
        allow read: if signedIn();
        allow write: if isAdmin();
      }
    }
  }
}
```

## AI Mentor Architecture

Do not call an AI provider directly from the browser with a secret key. Use one of:

- Firebase Cloud Functions
- A small Node/Express backend
- A serverless route on Vercel or Cloudflare

The client should send `{message, languagePreference, currentLessonId}` and receive beginner-safe guidance, hints, or motivational responses.

## Deployment

### Vercel

```bash
npm run build
```

Import the repository in Vercel, add the same `VITE_FIREBASE_*` environment variables, and deploy.

### Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

Use `dist` as the public directory and enable single-page app rewrites.

## Production Notes

- Add real video hosting and thumbnails.
- Store lesson completion in `lessonProgress`.
- Gate `/admin` by Firestore `role: "admin"`.
- Move AI mentor calls to a backend.
- Add image compression and low-bandwidth lesson modes for Android devices.
- Add offline notes using a service worker when the curriculum is finalized.
