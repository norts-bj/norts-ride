// Illustration : un bus sur la route de Ouidah, sous le soleil, entre des palmiers.
export function Bus() {
  return (
    <svg className="bus" viewBox="0 0 520 300" role="img" aria-label="Un bus sur la route de Ouidah, sous le soleil, entre des palmiers">
      <circle cx="420" cy="70" r="46" fill="#f2c230" />
      <path d="M0 210 Q130 170 260 200 T520 190 V300 H0Z" fill="#7a2410" />
      <g fill="#5c1b0c">
        <path d="M60 205 v-70" stroke="#5c1b0c" strokeWidth="7" strokeLinecap="round" />
        <path d="M60 138 q-40 -6 -52 18 q30 -12 52 -18 q-12 -38 -42 -40 q26 14 42 40 q8 -40 40 -44 q-30 14 -40 44 q42 -8 56 14 q-30 -10 -56 -14z" />
        <path d="M470 198 v-58" stroke="#5c1b0c" strokeWidth="6" strokeLinecap="round" />
        <path d="M470 142 q-34 -5 -44 15 q26 -10 44 -15 q-10 -32 -36 -34 q22 12 36 34 q7 -34 34 -37 q-26 12 -34 37 q36 -7 48 12 q-26 -8 -48 -12z" />
      </g>
      <path d="M0 262 H520 V300 H0Z" fill="#3a2a20" />
      <path d="M20 281 H70 M120 281 H170 M220 281 H270 M320 281 H370 M420 281 H470" stroke="#f2c230" strokeWidth="4" />
      <g>
        <rect x="128" y="150" width="270" height="100" rx="18" fill="#fbf1e2" />
        <rect x="128" y="214" width="270" height="36" fill="#e9d6bb" />
        <path d="M128 232 H398" stroke="#9c3418" strokeWidth="10" />
        <rect x="374" y="160" width="20" height="44" rx="6" fill="#2b3a44" />
        <g fill="#2b3a44">
          <rect x="146" y="164" width="42" height="34" rx="6" />
          <rect x="196" y="164" width="42" height="34" rx="6" />
          <rect x="246" y="164" width="42" height="34" rx="6" />
          <rect x="296" y="164" width="42" height="34" rx="6" />
        </g>
        <rect x="392" y="218" width="10" height="12" rx="3" fill="#f2c230" />
        <text x="150" y="226" fontFamily="Archivo,sans-serif" fontWeight="800" fontSize="13" fill="#9c3418">
          NORTS RIDE · OUIDAH
        </text>
      </g>
      <ellipse cx="265" cy="263" rx="150" ry="6" fill="#000" opacity=".25" />
      <g>
        <circle cx="182" cy="252" r="17" fill="#1c1410" />
        <circle cx="182" cy="252" r="7" fill="#9a8a7c" />
        <circle cx="344" cy="252" r="17" fill="#1c1410" />
        <circle cx="344" cy="252" r="7" fill="#9a8a7c" />
      </g>
    </svg>
  );
}
