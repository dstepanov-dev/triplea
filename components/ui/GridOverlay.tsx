type GridOverlayProps = {
  variant?: 'grid' | 'dots';
  fade?: boolean;
};

export default function GridOverlay({ variant = 'grid', fade = true }: GridOverlayProps) {
  return (
    <div
      aria-hidden
      className={[
        'pointer-events-none absolute inset-0',
        variant === 'grid' ? 'bg-tech-grid' : 'bg-tech-dots',
        fade ? '[mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]' : '',
      ].join(' ')}
    />
  );
}
