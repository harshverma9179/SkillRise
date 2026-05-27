export default function FeatureCard({ title, text, icon: Icon, className = '' }) {
  return (
    <article className={`glass rounded-lg p-5 transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 ${className}`}>
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#111111] bg-[#ffd86b] text-[#111111]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/64">{text}</p>
    </article>
  );
}
