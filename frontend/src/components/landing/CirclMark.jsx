/**
 * Large decorative hero mark: two interlocking crescents with orbs,
 * echoing the wordmark logo at hero scale. Purely presentational.
 */
export default function CirclMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 520 560"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="hero-grad-1" x1="40" y1="120" x2="260" y2="520" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b7cf6" />
          <stop offset="0.55" stopColor="#e8615f" />
          <stop offset="1" stopColor="#5b8def" />
        </linearGradient>
        <linearGradient id="hero-grad-2" x1="300" y1="140" x2="480" y2="540" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0994d" />
          <stop offset="1" stopColor="#e8615f" />
        </linearGradient>
      </defs>

      <circle cx="175" cy="60" r="34" fill="url(#hero-grad-1)" opacity="0.9" />
      <path
        d="M165 110C90 110 40 175 40 255C40 350 105 420 190 445"
        stroke="url(#hero-grad-1)"
        strokeWidth="72"
        strokeLinecap="round"
      />

      <circle cx="400" cy="145" r="26" fill="url(#hero-grad-2)" opacity="0.9" />
      <path
        d="M392 185C465 185 495 240 495 300C495 375 445 425 380 445"
        stroke="url(#hero-grad-2)"
        strokeWidth="58"
        strokeLinecap="round"
      />
    </svg>
  );
}
