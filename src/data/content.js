import {
  BadgeCheck,
  BookOpen,
  Bot,
  BrainCircuit,
  Code2,
  Compass,
  FileQuestion,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  MonitorSmartphone,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRoundCheck,
  Zap
} from 'lucide-react';

export const brand = {
  name: 'SkillRise AI',
  tagline: 'From zero confidence to future-ready skills.',
  logoConcept: 'A rising signal mark shaped like an open book, with a soft mint-blue glow for growth and technology.',
  palette: [
    { name: 'Deep Ink', value: '#071014' },
    { name: 'Orbit Navy', value: '#09131F' },
    { name: 'Learning Mint', value: '#5EF3B4' },
    { name: 'AI Cyan', value: '#55D7FF' },
    { name: 'Warm Coral', value: '#FF7A6B' },
    { name: 'Badge Amber', value: '#FFD166' }
  ],
  nameIdeas: ['SkillRise AI', 'CodeSaathi', 'FuturePath Labs', 'NayiTech Academy', 'ZeroToBuild']
};

export const features = [
  { title: 'Computer basics first', text: 'Mouse, keyboard, files, browser, email, and internet safety taught step by step.', icon: MonitorSmartphone },
  { title: 'Hindi + English support', text: 'Simple explanations, bilingual placeholders, and examples that feel familiar.', icon: Globe2 },
  { title: 'Project-led learning', text: 'Students build pages, apps, quizzes, and AI mini tools from the first month.', icon: Rocket },
  { title: 'AI mentor help', text: 'A patient assistant gives hints, motivation, and beginner-safe explanations.', icon: Bot },
  { title: 'Career roadmaps', text: 'Clear paths for web, AI, cybersecurity, app development, and UI/UX design.', icon: Compass },
  { title: 'Confidence system', text: 'Streaks, badges, daily goals, and small wins keep students moving.', icon: Trophy }
];

export const strugglePoints = [
  'Theory-heavy classes without practice',
  'Fear of English technical words',
  'No project portfolio or guidance',
  'Low access to mentors and computers',
  'Confusing online courses made for advanced learners'
];

export const roadmap = [
  {
    title: 'Web Development',
    icon: Code2,
    tone: 'from-mint/30 to-cyan/20',
    beginner: 'HTML, CSS, browser basics, simple portfolio',
    intermediate: 'JavaScript, React, forms, Firebase',
    advanced: 'Full-stack apps, APIs, deployment, performance',
    projects: ['Personal website', 'School result app', 'Local shop website']
  },
  {
    title: 'AI Engineering',
    icon: BrainCircuit,
    tone: 'from-lilac/30 to-cyan/20',
    beginner: 'AI literacy, prompts, data basics',
    intermediate: 'Python, notebooks, APIs, simple models',
    advanced: 'RAG apps, agents, evaluation, responsible AI',
    projects: ['AI study helper', 'Local language chatbot', 'Document Q&A app']
  },
  {
    title: 'Cybersecurity',
    icon: ShieldCheck,
    tone: 'from-coral/30 to-amber/20',
    beginner: 'Passwords, phishing, device safety',
    intermediate: 'Networks, Linux, web security basics',
    advanced: 'CTFs, audits, secure coding, incident response',
    projects: ['Safety checklist app', 'Password lab', 'Phishing awareness page']
  },
  {
    title: 'App Development',
    icon: MonitorSmartphone,
    tone: 'from-cyan/30 to-mint/20',
    beginner: 'UI screens, app flows, mobile basics',
    intermediate: 'React Native concepts, storage, auth',
    advanced: 'Offline apps, notifications, app publishing',
    projects: ['Habit tracker', 'Village notice app', 'Study planner']
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    tone: 'from-amber/30 to-lilac/20',
    beginner: 'Layout, color, typography, accessibility',
    intermediate: 'Figma, prototypes, user research',
    advanced: 'Design systems, product thinking, handoff',
    projects: ['Course app redesign', 'Local service booking flow', 'Portfolio case study']
  }
];

export const courses = [
  {
    id: 'computer_basics',
    title: 'Computer Confidence Bootcamp',
    level: 'Absolute beginner',
    lessons: 18,
    language: 'Hindi + English',
    badge: 'Start Here',
    gradient: 'from-[#bfe5df] to-[#bfe5df]'
  },
  {
    id: 'first_website',
    title: 'Build Your First Website',
    level: 'Beginner',
    lessons: 24,
    language: 'Simple English',
    badge: 'Project',
    gradient: 'from-[#c9e9fb] to-[#c9e9fb]'
  },
  {
    id: 'ai_tools',
    title: 'AI Tools for Students',
    level: 'Beginner',
    lessons: 16,
    language: 'Hindi + English',
    badge: 'AI Ready',
    gradient: 'from-[#ffd8cf] to-[#ffd8cf]'
  }
];

export const lessons = [
  { id: 'keyboard_shortcuts', title: 'How to use keyboard shortcuts safely' },
  { id: 'first_html_page', title: 'Create your first HTML page' },
  { id: 'css_spacing', title: 'Add colors and spacing with CSS' },
  { id: 'variables_intro', title: 'Understand variables using real examples' },
  { id: 'ai_questions', title: 'Ask AI better questions without copying blindly' }
];

export const testimonials = [
  { name: 'Aarti, Class 10', text: 'I was scared to touch code. Now I made a school notice website and showed my teacher.' },
  { name: 'Faizan, Class 11', text: 'The Hindi hints helped me understand JavaScript. The small projects made me confident.' },
  { name: 'Meena, First-year student', text: 'The roadmap showed what to learn next. I finally feel technology is for me too.' }
];

export const faq = [
  { q: 'Can I start without knowing computers?', a: 'Yes. The first path starts with computer basics, typing, files, internet, and safety.' },
  { q: 'Is English required?', a: 'No. Lessons include simple English with Hindi support placeholders and local examples.' },
  { q: 'Will I build projects?', a: 'Yes. Every module ends with a small practical project you can show in a portfolio.' },
  { q: 'Can teachers or admins add lessons?', a: 'Yes. The admin area includes content, quiz, and student tracking workflows.' }
];

export const dashboardStats = [
  { label: 'Course progress', value: '43%', icon: LayoutDashboard },
  { label: 'Learning streak', value: '12 days', icon: Zap },
  { label: 'Badges earned', value: '8', icon: BadgeCheck },
  { label: 'Quiz score', value: '86%', icon: FileQuestion }
];

export const activities = [
  'Completed: HTML headings and paragraphs',
  'Earned badge: First Web Page',
  'Asked AI Mentor: What is a variable?',
  'Practiced typing for 10 minutes'
];

export const adminCards = [
  { title: 'Upload course', text: 'Create modules, videos, notes, and bilingual summaries.', icon: BookOpen },
  { title: 'Add lesson', text: 'Attach video URL, markdown notes, practice task, and quiz.', icon: GraduationCap },
  { title: 'Create quiz', text: 'Add MCQs with instant feedback and difficulty level.', icon: FileQuestion },
  { title: 'Track students', text: 'View streaks, completion, scores, and support needs.', icon: UserRoundCheck },
  { title: 'Manage roles', text: 'Assign student or admin access through Firestore profiles.', icon: LockKeyhole },
  { title: 'Motivate cohorts', text: 'Send weekly goals, quotes, and achievement badges.', icon: Sparkles }
];

export const quizQuestions = [
  {
    question: 'Which tag is used for the biggest heading in HTML?',
    options: ['<h1>', '<p>', '<button>', '<img>'],
    answer: '<h1>',
    hint: 'Headings use h numbers. The biggest one starts at 1.'
  },
  {
    question: 'What does CSS mainly control?',
    options: ['Page style', 'Database password', 'Computer power', 'Internet speed'],
    answer: 'Page style',
    hint: 'CSS makes the page look better with color, spacing, and layout.'
  },
  {
    question: 'A variable is like a...',
    options: ['Named box for a value', 'Broken keyboard', 'Video file', 'Wi-Fi cable'],
    answer: 'Named box for a value',
    hint: 'You can store a number, text, or other value in it.'
  }
];
