export function Crow({ message }: { message: string }) {
  return (
    <div aria-hidden className="messenger">
      <div className="call">{message}</div>
      <svg className="raven" viewBox="0 0 220 200" fill="#12111a">
        <defs>
          <g id="plumes">
            <path d="M98 103 Q115 58 149 36 L200 9 Q204 15 164 44 L211 20 Q210 29 166 55 L212 37 Q210 45 166 66 L203 57 Q201 65 162 77 L191 74 Q187 81 156 87 L179 86 Q169 98 148 99 Q116 121 98 103Z" />
            <path
              d="M110 96Q141 55 175 39L151 59 177 50 150 67 177 62 146 76 164 73 137 86 150 84Z"
              fill="#313242"
            />
            <path d="M113 90Q146 42 185 24Q157 48 146 61Z" fill="#565369" />
          </g>
        </defs>
        <use href="#plumes" className="far" />
        <path d="M188 111L145 102Q126 92 108 94L73 104Q56 93 43 107Q19 111 13 122L44 118Q52 131 75 131Q106 143 144 118L184 132L203 127L182 118L210 120Z" />
        <path
          fill="#45495d"
          d="M16 119L45 108 42 114ZM46 107Q58 94 69 105L54 104Z"
        />
        <circle cx="54" cy="110" r="3.1" fill="#f44131" />
        <circle cx="53" cy="109" r="1.3" fill="white" />
        <path
          d="M109 129L130 139 143 133M126 137L141 140"
          stroke="#15121a"
          strokeWidth="3"
          fill="none"
        />
        <use href="#plumes" className="near" />
      </svg>
    </div>
  );
}
