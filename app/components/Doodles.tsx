type DoodleProps = {
  className?: string;
};

export function Flower({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {[0, 72, 144, 216, 288].map((degrees) => (
        <ellipse
          key={degrees}
          cx="60"
          cy="34"
          rx="15"
          ry="25"
          fill="#fffaf0"
          stroke="#e4d4bd"
          strokeWidth="1.5"
          transform={`rotate(${degrees} 60 60)`}
        />
      ))}
      <circle cx="60" cy="60" r="9" fill="#ffbe12" stroke="#e0a400" strokeWidth="1.5" />
      <circle cx="57" cy="57" r="2.2" fill="#fff6d6" />
    </svg>
  );
}

export function Leaf({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M18 102C20 64 45 26 104 14c-4 55-37 92-86 88Z"
        fill="#2f8f4e"
        stroke="#1f6b38"
        strokeWidth="2"
      />
      <path
        d="M22 98C40 76 62 52 96 26"
        stroke="#1f6b38"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M50 70C58 62 67 56 78 52M38 82C46 80 53 76 60 71M62 54C68 46 75 40 84 35"
        stroke="#1f6b38"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".7"
      />
    </svg>
  );
}

export function Camera({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 180 170"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <g transform="rotate(-4 90 85)">
        <rect
          x="22"
          y="38"
          width="136"
          height="104"
          rx="18"
          fill="#a9d8c8"
          stroke="#1f6b5a"
          strokeWidth="3"
        />
        <rect x="32" y="48" width="116" height="84" rx="12" fill="#c7ebdd" />
        <rect
          x="44"
          y="60"
          width="30"
          height="22"
          rx="4"
          fill="#fffaf0"
          stroke="#1f6b5a"
          strokeWidth="2"
        />
        <circle cx="108" cy="92" r="34" fill="#2b2824" stroke="#1f6b5a" strokeWidth="3" />
        <circle cx="108" cy="92" r="24" fill="#4a4a4a" />
        <circle cx="108" cy="92" r="14" fill="#141414" />
        <circle cx="101" cy="85" r="5" fill="#fff" opacity=".8" />
        <rect x="44" y="112" width="52" height="8" rx="4" fill="#e8899e" />
        <rect x="44" y="122" width="36" height="8" rx="4" fill="#ffbe12" />
        <circle cx="138" cy="58" r="7" fill="#ffbe12" stroke="#1f6b5a" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function Soda({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 190"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <g transform="rotate(6 60 95)">
        <path
          d="M34 58h52l-6 104a10 10 0 0 1-10 9H50a10 10 0 0 1-10-9L34 58Z"
          fill="#fbf7ec"
          fillOpacity=".55"
          stroke="#2b2824"
          strokeWidth="2.5"
        />
        <path
          d="M38 78h44l-4 80a8 8 0 0 1-8 7H50a8 8 0 0 1-8-7L38 78Z"
          fill="#b5651d"
          fillOpacity=".75"
        />
        <rect
          x="40"
          y="86"
          width="16"
          height="16"
          rx="3"
          fill="#fff"
          opacity=".55"
          transform="rotate(-10 48 94)"
        />
        <rect
          x="60"
          y="104"
          width="14"
          height="14"
          rx="3"
          fill="#fff"
          opacity=".45"
          transform="rotate(12 67 111)"
        />
        <rect
          x="48"
          y="120"
          width="12"
          height="12"
          rx="3"
          fill="#fff"
          opacity=".4"
          transform="rotate(-8 54 126)"
        />
        <path d="M62 58 78 8" stroke="#2f8f4e" strokeWidth="8" strokeLinecap="round" />
        <path
          d="M62 58 78 8"
          stroke="#fffaf0"
          strokeWidth="3"
          strokeDasharray="8 8"
          strokeLinecap="round"
        />
        <ellipse
          cx="60"
          cy="58"
          rx="28"
          ry="6"
          fill="#fbf7ec"
          fillOpacity=".7"
          stroke="#2b2824"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

export function Cassette({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <rect x="10" y="10" width="160" height="100" rx="10" fill="#f5edda" stroke="#2b2824" strokeWidth="2.5" />
      <rect x="22" y="22" width="136" height="52" rx="6" fill="#e8899e" stroke="#2b2824" strokeWidth="2" />
      <rect x="48" y="34" width="84" height="28" rx="4" fill="#fbf7ec" stroke="#2b2824" strokeWidth="1.5" />
      <circle cx="70" cy="48" r="9" fill="#2b2824" />
      <circle cx="70" cy="48" r="4" fill="#fbf7ec" />
      <circle cx="110" cy="48" r="9" fill="#2b2824" />
      <circle cx="110" cy="48" r="4" fill="#fbf7ec" />
      <rect x="30" y="84" width="120" height="14" rx="4" fill="#ffbe12" stroke="#2b2824" strokeWidth="1.5" />
      <text
        x="90"
        y="94"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="8"
        fill="#2b2824"
        letterSpacing="1"
      >
        SIDE A · SERO MIX
      </text>
    </svg>
  );
}

export function Sparkle({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M40 4 46 30 72 36 46 42 40 68 34 42 8 36 34 30Z"
        fill="#ffbe12"
        stroke="#2b2824"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M40 16 43 33 60 36 43 39 40 56 37 39 20 36 37 33Z"
        fill="#fffaf0"
        opacity=".55"
      />
    </svg>
  );
}

export function Smiley({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <circle cx="50" cy="50" r="44" fill="#ffbe12" stroke="#2b2824" strokeWidth="3" />
      <circle cx="36" cy="40" r="4.5" fill="#2b2824" />
      <circle cx="64" cy="40" r="4.5" fill="#2b2824" />
      <path
        d="M32 60c6 10 30 10 36 0"
        stroke="#2b2824"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M22 28c2-6 7-10 13-11M78 28c-2-6-7-10-13-11"
        stroke="#2b2824"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowDoodle({ className = "" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M8 14c34 2 62 18 82 48"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="1 8"
      />
      <path
        d="m78 48 14 18 18-8"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Postmark({
  className = "",
  id = "postmark",
}: DoodleProps & { id?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <path
          id={`${id}-circle`}
          d="M80,80 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"
        />
      </defs>
      <circle cx="80" cy="80" r="62" stroke="currentColor" strokeWidth="2" />
      <circle
        cx="80"
        cy="80"
        r="38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 4"
      />
      <text fill="currentColor" fontSize="8.5" fontFamily="monospace" letterSpacing="2.5">
        <textPath
          href={`#${id}-circle`}
          startOffset="0%"
          textLength="350"
          lengthAdjust="spacing"
        >
          TANUSHREE · PORTFOLIO · 2026 · INDIA ·
        </textPath>
      </text>
      <path
        d="M64 74c8 8 24 8 32 0M64 88c8-8 24-8 32 0"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
