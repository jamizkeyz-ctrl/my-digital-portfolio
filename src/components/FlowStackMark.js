// FlowStack Digital Labs icon: a wave (flow) over two stacked layers (stack)
export default function FlowStackMark({ size = 32, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect width="64" height="64" rx="16" fill="#0b1220" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
      <path d="M15 23.5c4.6 0 6.1-7.5 10.7-7.5s6.1 7.5 10.6 7.5 6.1-7.5 10.7-7.5" fill="none" stroke="#4f7cff" strokeWidth="5.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 33.5h32" stroke="#ffffff" strokeWidth="5.4" strokeLinecap="round" />
      <path d="M15 44.5h22" stroke="#ffffff" strokeWidth="5.4" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}
