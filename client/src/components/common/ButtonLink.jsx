import { trackCta } from "../../hooks/useCtaTracking";

const baseStyles = `
  inline-flex
  items-center
  justify-center
  gap-2
  min-h-12
  shrink-0
  rounded-none
  border
  px-5
  py-3
  text-[11px]
  font-bold
  uppercase
  tracking-[0.08em]
  no-underline
  transition-all
  duration-200
  focus:outline-none
  focus:ring-2
  focus:ring-[#ff3b1f]/50
  disabled:pointer-events-none
`;

const variantStyles = {
  primary: `
    border-[#ff3b1f]
    bg-[#ff3b1f]
    text-white
    hover:border-[#e6321b]
    hover:bg-[#e6321b]
    hover:shadow-[0_10px_30px_rgba(255,59,31,0.18)]
  `,

  outline: `
    border-white/20
    bg-transparent
    text-[#f3efe6]
    hover:border-[#ff3b1f]
    hover:bg-[#ff3b1f]/[0.06]
    hover:text-white
  `,

  ghost: `
    border-transparent
    bg-transparent
    text-[#f3efe6]
    hover:border-white/10
    hover:bg-white/[0.04]
  `,
};

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  cta,
  external = false,
  className = "",
}) {
  const handleClick = () => {
    if (cta) {
      trackCta(cta);
    }
  };

  const styles = variantStyles[variant] || variantStyles.primary;

  return (
    <a
      href={href}
      onClick={handleClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`
        ${baseStyles}
        ${styles}
        ${className}
      `}
    >
      {children}
    </a>
  );
}
