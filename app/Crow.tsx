export function Crow({ message }: { message: string }) {
  return (
    <div aria-hidden className="messenger">
      <div className="call">{message}</div>
      <svg className="raven" viewBox="0 0 220 200" fill="#090a10">
        <defs>
          <linearGradient id="crowFeather" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b2b4a" />
            <stop offset="55%" stopColor="#0b0d16" />
            <stop offset="100%" stopColor="#050508" />
          </linearGradient>
          <g id="plumes">
            <path
              d="M98 103 Q115 58 149 36 L200 9 Q204 15 164 44 L211 20 Q210 29 166 55 L212 37 Q210 45 166 66 L203 57 Q201 65 162 77 L191 74 Q187 81 156 87 L179 86 Q169 98 148 99 Q116 121 98 103Z"
              fill="url(#crowFeather)"
              stroke="#398bff"
              strokeOpacity="0.28"
              strokeWidth="0.9"
            />
            <path
              d="M110 96Q141 55 175 39L151 59 177 50 150 67 177 62 146 76 164 73 137 86 150 84Z"
              fill="#15223c"
            />
            <path
              d="M113 90Q146 42 185 24Q157 48 146 61Z"
              fill="#2e4d80"
              fillOpacity="0.72"
            />
          </g>
        </defs>
        <use href="#plumes" className="far" />
        <path
          d="M188 111L145 102Q126 92 108 94L73 104Q56 93 43 107Q19 111 13 122L44 118Q52 131 75 131Q106 143 144 118L184 132L203 127L182 118L210 120Z"
          fill="url(#crowFeather)"
          stroke="#80dfff"
          strokeOpacity="0.32"
          strokeWidth="0.9"
        />
        <path
          fill="#263f6b"
          d="M16 119L45 108 42 114ZM46 107Q58 94 69 105L54 104Z"
        />
        <path
          d="M68 113Q98 102 134 112"
          stroke="#80dfff"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="54" cy="110" r="3.4" fill="#d71935" />
        <circle cx="53" cy="109" r="1.3" fill="#ffd6dc" />
        <path
          d="M109 129L130 139 143 133M126 137L141 140"
          stroke="#1d2740"
          strokeWidth="3"
          fill="none"
        />
        <use href="#plumes" className="near" />
      </svg>
    </div>
  );
}
