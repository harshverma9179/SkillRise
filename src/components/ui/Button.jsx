import { Link } from 'react-router-dom';

const variants = {
  primary: 'border-2 border-[#111111] bg-[#32c6b6] text-[#111111] shadow-[4px_4px_0_#111111] hover:-translate-y-0.5 hover:bg-[#ffd86b]',
  secondary: 'border-2 border-[#111111] bg-[#fffdf6] text-[#111111] shadow-[4px_4px_0_#111111] hover:-translate-y-0.5 hover:bg-[#c9e9fb]',
  ghost: 'border-2 border-transparent text-[#111111] hover:border-[#111111] hover:bg-[#fffdf6]'
};

export default function Button({
  children,
  to,
  type = 'button',
  variant = 'primary',
  className = '',
  icon: Icon,
  ...props
}) {
  const classes = `focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition duration-200 ${variants[variant]} ${className}`;
  const content = (
    <>
      {Icon ? <Icon className="h-4 w-4" aria-hidden="true" /> : null}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
