import { Bot, Send, Sparkles, User } from 'lucide-react';
import { useState } from 'react';
import Button from '../components/ui/Button.jsx';

const starterMessages = [
  { from: 'mentor', text: 'Hi. Ask me in Hindi or English. I will explain slowly and give hints before answers.' },
  { from: 'student', text: 'What is JavaScript?' },
  { from: 'mentor', text: 'JavaScript makes a webpage respond. Example: when you click a button and something changes, JavaScript is often doing that work.' }
];

export default function Mentor() {
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState('');

  function sendMessage(event) {
    event.preventDefault();
    if (!input.trim()) return;
    setMessages((current) => [
      ...current,
      { from: 'student', text: input },
      {
        from: 'mentor',
        text: 'Great question. First, tell me what you already tried. Hint: break the problem into one small step and test it.'
      }
    ]);
    setInput('');
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <section className="glass flex min-h-[680px] flex-col rounded-2xl p-4 sm:p-5">
        <div className="mb-4 flex items-center gap-3 border-b border-white/10 pb-4">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-mint/12 text-mint">
            <Bot className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">AI Mentor</h1>
            <p className="text-sm text-white/58">Doubts, hints, motivation, and beginner-friendly explanations.</p>
          </div>
        </div>
        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto pr-1">
          {messages.map((message, index) => {
            const isMentor = message.from === 'mentor';
            return (
              <div key={`${message.text}-${index}`} className={`flex gap-3 ${isMentor ? '' : 'justify-end'}`}>
                {isMentor ? (
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mint/12 text-mint"><Bot className="h-4 w-4" /></div>
                ) : null}
                <div className={`max-w-[82%] rounded-2xl p-4 text-sm leading-6 ${isMentor ? 'bg-white/8 text-white/72' : 'bg-mint text-ink'}`}>
                  {message.text}
                </div>
                {!isMentor ? (
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan/12 text-cyan"><User className="h-4 w-4" /></div>
                ) : null}
              </div>
            );
          })}
        </div>
        <form onSubmit={sendMessage} className="mt-4 flex gap-2 border-t border-white/10 pt-4">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask in Hindi or English..."
            className="focus-ring min-h-12 flex-1 rounded-lg border border-white/10 bg-white/8 px-4 text-white placeholder:text-white/38"
          />
          <Button type="submit" icon={Send}>Send</Button>
        </form>
      </section>

      <aside className="space-y-5">
        <div className="glass rounded-2xl p-5">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-white"><Sparkles className="h-5 w-5 text-amber" /> Mentor modes</h2>
          {['Explain like class 9', 'Give only a hint', 'Translate tech word', 'Motivate me', 'Check my code'].map((mode) => (
            <button key={mode} className="focus-ring mb-3 w-full rounded-lg bg-white/7 px-4 py-3 text-left text-sm font-bold text-white/72 hover:bg-white/12">
              {mode}
            </button>
          ))}
        </div>
        <div className="glass rounded-2xl p-5">
          <h2 className="text-xl font-extrabold text-white">Production note</h2>
          <p className="mt-3 text-sm leading-6 text-white/66">
            Connect this panel to your preferred AI API through a secure backend or Firebase Cloud Function. Keep keys off the client.
          </p>
        </div>
      </aside>
    </div>
  );
}
