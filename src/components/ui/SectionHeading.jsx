export default function SectionHeading({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-mint">{eyebrow}</p> : null}
      <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-7 text-white/68 sm:text-lg">{text}</p> : null}
    </div>
  );
}
