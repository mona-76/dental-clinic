function Logo({
    className = "",
    light = false
}) {
  return (
      <div className={`logo ${className} ${light ? "light" : ""}`}>

      <svg
        viewBox="0 0 48 48"
        className="logo-icon"
        role="img"
        aria-label="Lumina mark"
      >
        <defs>
          <linearGradient id="lumina-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        <rect
          width="48"
          height="48"
          rx="14"
          fill="url(#lumina-mark)"
        />

        <path
          d="M24 12c-4.6 0-7.6 2.2-7.6 6.6 0 3.4 1 6.2 1.8 9.6.7 3 1.2 6.8 3.2 6.8 1.7 0 1.7-3.2 2.6-3.2s.9 3.2 2.6 3.2c2 0 2.5-3.8 3.2-6.8.8-3.4 1.8-6.2 1.8-9.6 0-4.4-3-6.6-7.6-6.6Z"
          fill="white"
        />
      </svg>

      <div className="logo-text">
        <h3>Lumina</h3>
        <span>Dental Studio</span>
      </div>

    </div>
  );
}

export default Logo;