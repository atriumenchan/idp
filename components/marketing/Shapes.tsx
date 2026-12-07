export function WaveDown({ fill }: { fill: string }) {
  return (
    <svg className="block w-full" viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 28C240 72 480 0 720 28C960 56 1200 8 1440 36V72H0Z" fill={fill} />
    </svg>
  );
}

export function WaveUp({ fill }: { fill: string }) {
  return (
    <svg className="block w-full" viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 44C280 8 520 64 780 32C1040 0 1240 48 1440 20V0H0Z" fill={fill} />
    </svg>
  );
}

export function ArcStroke({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 420" fill="none" aria-hidden="true">
      <circle cx="210" cy="210" r="196" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="0.6" opacity="0.45" />
    </svg>
  );
}
