type AmbientGlowsProps = {
  variant?: 'hero' | 'soft' | 'edge';
};

export default function AmbientGlows({ variant = 'soft' }: AmbientGlowsProps) {
  if (variant === 'hero') {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] sm:h-[40rem] sm:w-[40rem] rounded-full bg-metal/30 blur-[120px] sm:blur-[140px] animate-float-slow" />
        <div className="absolute top-1/4 -right-40 h-[24rem] w-[24rem] sm:h-[36rem] sm:w-[36rem] rounded-full bg-metal-champagne/15 blur-[120px] sm:blur-[140px] animate-float-slower" />
        <div className="absolute bottom-0 left-1/3 h-[20rem] w-[20rem] sm:h-[28rem] sm:w-[28rem] rounded-full bg-metal-warm/25 blur-[100px] sm:blur-[120px] animate-pulse-soft" />
      </div>
    );
  }

  if (variant === 'edge') {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-1/2 h-[16rem] w-[16rem] sm:h-[24rem] sm:w-[24rem] -translate-y-1/2 rounded-full bg-metal/15 blur-[100px] sm:blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-[14rem] w-[14rem] sm:h-[20rem] sm:w-[20rem] rounded-full bg-metal-champagne/10 blur-[100px] sm:blur-[120px]" />
      </div>
    );
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/4 top-1/4 h-[18rem] w-[18rem] sm:h-[26rem] sm:w-[26rem] rounded-full bg-metal-warm/12 blur-[100px] sm:blur-[120px]" />
      <div className="absolute right-1/4 bottom-1/4 h-[16rem] w-[16rem] sm:h-[22rem] sm:w-[22rem] rounded-full bg-metal-champagne/10 blur-[100px] sm:blur-[110px]" />
    </div>
  );
}
