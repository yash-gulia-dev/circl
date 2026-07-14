export default function Logo({ className = "", showWordmark = true }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="9.5" cy="4.5" r="2" fill="#8b7cf6" />
        <path
          d="M9 6.5C4.5 6.5 2 9.8 2 13.5C2 18.2 6 21.5 10.5 22.5C11 20 10.8 17.6 9.2 15.6C7.9 14 6.8 12.2 7.5 10C8.1 8.2 9.8 7 12 7"
          stroke="url(#circl-grad-1)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <circle cx="18.5" cy="8" r="1.8" fill="#f0994d" />
        <path
          d="M18 10C21.8 10 24 12.8 24 16C24 20 20.8 22.8 17 23.5C16.6 21.3 16.8 19.3 18.1 17.6C19.2 16.2 20.1 14.7 19.5 12.8C19 11.3 17.6 10.3 16 10.3"
          stroke="url(#circl-grad-2)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="circl-grad-1" x1="2" y1="6" x2="11" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8b7cf6" />
            <stop offset="1" stopColor="#e8615f" />
          </linearGradient>
          <linearGradient id="circl-grad-2" x1="16" y1="10" x2="24" y2="23" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f0994d" />
            <stop offset="1" stopColor="#e8615f" />
          </linearGradient>
        </defs>
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Circl
        </span>
      )}
    </div>
  );
}
