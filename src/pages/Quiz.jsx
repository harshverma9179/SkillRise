import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import Button from '../components/ui/Button.jsx';
import { quizQuestions } from '../data/content.js';
import { useAuth } from '../hooks/useAuth.js';

export default function Quiz() {
  const { profile, recordQuizScore } = useAuth();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = useMemo(
    () => quizQuestions.filter((item, index) => answers[index] === item.answer).length,
    [answers]
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <section className="glass rounded-2xl p-5 sm:p-7">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-mint">Beginner quiz</p>
        <h1 className="mt-3 text-3xl font-extrabold text-white">Check understanding, not memory</h1>
        <p className="mt-3 text-white/66">Instant feedback helps students learn gently after each attempt.</p>

        <div className="mt-7 space-y-5">
          {quizQuestions.map((item, index) => {
            const selected = answers[index];
            const isCorrect = submitted && selected === item.answer;
            const isWrong = submitted && selected && selected !== item.answer;
            return (
              <article key={item.question} className="rounded-lg border border-white/10 bg-white/7 p-4">
                <h2 className="font-extrabold text-white">{index + 1}. {item.question}</h2>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {item.options.map((option) => (
                    <label key={option} className={`rounded-lg border p-3 text-sm font-bold transition ${selected === option ? 'border-mint bg-mint/12 text-mint' : 'border-white/10 bg-white/6 text-white/66'}`}>
                      <input
                        type="radio"
                        name={`q-${index}`}
                        value={option}
                        checked={selected === option}
                        onChange={() => setAnswers({ ...answers, [index]: option })}
                        className="sr-only"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {submitted ? (
                  <div className={`mt-4 flex items-start gap-3 rounded-lg p-3 text-sm leading-6 ${isCorrect ? 'bg-mint/10 text-mint' : 'bg-coral/10 text-coral'}`}>
                    {isCorrect ? <CheckCircle2 className="mt-0.5 h-4 w-4" /> : <XCircle className="mt-0.5 h-4 w-4" />}
                    <span>{isWrong ? item.hint : 'Correct. Nice small win.'}</span>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
        <Button
          className="mt-6"
          onClick={() => {
            setSubmitted(true);
            recordQuizScore(Math.round((score / quizQuestions.length) * 100));
          }}
        >
          Submit quiz
        </Button>
      </section>

      <aside className="space-y-5">
        <div className="glass rounded-2xl p-5 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-mint">Score</p>
          <p className="mt-3 text-6xl font-extrabold text-white">{submitted ? score : '-'}</p>
          <p className="mt-2 text-sm text-white/58">out of {quizQuestions.length}</p>
          <p className="mt-4 text-sm font-semibold text-white/58">Best saved score: {profile?.quizScore ?? 0}%</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <h2 className="mb-3 flex items-center gap-2 text-xl font-extrabold text-white"><HelpCircle className="h-5 w-5 text-amber" /> Difficulty</h2>
          <p className="text-sm leading-6 text-white/66">This quiz is intentionally beginner level. Harder quizzes should unlock only after confidence grows.</p>
        </div>
      </aside>
    </div>
  );
}
