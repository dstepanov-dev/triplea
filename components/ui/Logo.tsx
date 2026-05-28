type LogoProps = {
  className?: string;
};

export default function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="#top"
      className={`group inline-flex items-center gap-3 ${className}`}
      aria-label="Triple A Studio — home"
    >
      <img
        src="/img/logo.png"
        alt="Triple A Studio"
        className="h-8 sm:h-9 md:h-10 w-auto select-none drop-shadow-[0_2px_8px_rgba(201,184,148,0.22)] transition-transform duration-500 group-hover:scale-[1.03]"
        draggable={false}
      />
    </a>
  );
}
