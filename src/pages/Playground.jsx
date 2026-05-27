import { Play, RotateCcw, Save } from 'lucide-react';
import { useMemo, useState } from 'react';
import Button from '../components/ui/Button.jsx';

const starterCode = `<!doctype html>
<html>
  <head>
    <style>
      body {
        font-family: Arial, sans-serif;
        background: #fbf8ee;
        color: #111111;
        padding: 24px;
      }
      .card {
        background: #bfe5df;
        border: 2px solid #111111;
        border-radius: 12px;
        padding: 20px;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Hello, I am learning coding!</h1>
      <p>Today I built my first web card.</p>
      <button onclick="sayHi()">Click me</button>
    </div>
    <script>
      function sayHi() {
        document.body.insertAdjacentHTML('beforeend', '<p>Great job. Keep building!</p>');
      }
    </script>
  </body>
</html>`;

export default function Playground() {
  const [code, setCode] = useState(starterCode);
  const [output, setOutput] = useState(starterCode);
  const preview = useMemo(() => output, [output]);

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_0.9fr]">
      <section className="glass rounded-2xl p-4 sm:p-5">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-white">Coding Practice Playground</h1>
            <p className="mt-1 text-sm text-white/60">HTML, CSS, and JavaScript in one beginner-friendly editor.</p>
          </div>
          <div className="flex gap-2">
            <Button icon={Play} onClick={() => setOutput(code)}>Run</Button>
            <Button variant="secondary" icon={RotateCcw} onClick={() => { setCode(starterCode); setOutput(starterCode); }}>Reset</Button>
          </div>
        </div>
        <textarea
          value={code}
          onChange={(event) => setCode(event.target.value)}
          spellCheck="false"
          className="focus-ring min-h-[520px] w-full resize-y rounded-lg border-2 border-[#111111] bg-[#fffdf6] p-4 font-mono text-sm leading-6 text-[#111111] shadow-[4px_4px_0_#111111]"
          aria-label="Code editor"
        />
      </section>

      <section className="space-y-5">
        <div className="glass rounded-2xl p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-white">Output console</h2>
            <span className="rounded-full bg-mint/12 px-3 py-1 text-xs font-bold text-mint">Live preview</span>
          </div>
          <iframe
            title="Code output"
            srcDoc={preview}
            sandbox="allow-scripts"
            className="h-[360px] w-full rounded-lg border border-white/10 bg-white"
          />
        </div>

        <div className="glass rounded-2xl p-5">
          <h2 className="text-xl font-extrabold text-white">Beginner hint</h2>
          <p className="mt-3 text-sm leading-6 text-white/66">
            Change the heading text first. Then change one color. Run after every small change so you can see cause and effect.
          </p>
          <Button to="/mentor" variant="secondary" icon={Save} className="mt-5">Ask for a hint</Button>
        </div>
      </section>
    </div>
  );
}
