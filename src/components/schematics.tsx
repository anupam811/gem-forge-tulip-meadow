export function CrdsSchematic() {
  return (
    <figure className="schematic">
      <svg viewBox="0 0 420 540" role="img" aria-labelledby="crds-title crds-desc">
        <title id="crds-title">Cavity ring-down layout</title>
        <desc id="crds-desc">
          A laser pulse enters a cavity between two highly reflective mirrors. Light that leaks through the far mirror is timed by a detector while gas flows through the cell.
        </desc>
        <rect x="28" y="28" width="364" height="484" fill="none" stroke="currentColor" strokeOpacity="0.28" />
        <text x="48" y="64" fill="currentColor" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" letterSpacing="2">
          SOURCE
        </text>
        <rect x="48" y="246" width="78" height="40" fill="none" stroke="currentColor" />
        <text x="62" y="270" fill="currentColor" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          DFB
        </text>
        <line x1="126" y1="266" x2="168" y2="266" stroke="#c24a1a" strokeWidth="1.5" />
        <path d="M168 196 Q196 266 168 336" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M318 196 Q290 266 318 336" fill="none" stroke="currentColor" strokeWidth="2.5" />
        {[0, 1, 2, 3, 4].map((pass) => (
          <line
            key={pass}
            x1="176"
            x2="310"
            y1={228 + pass * 16}
            y2={228 + pass * 16}
            stroke="currentColor"
            strokeOpacity={0.85 - pass * 0.15}
          />
        ))}
        <rect x="188" y="188" width="110" height="156" fill="none" stroke="currentColor" strokeDasharray="3 4" strokeOpacity="0.55" />
        <text x="214" y="178" fill="#c24a1a" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" letterSpacing="1.5">
          FLOW
        </text>
        <line x1="318" y1="266" x2="352" y2="266" stroke="#c24a1a" strokeWidth="1.5" />
        <rect x="352" y="246" width="36" height="40" fill="none" stroke="currentColor" />
        <text x="336" y="310" fill="currentColor" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          DETECTOR
        </text>
        <path d="M243 188 V156" stroke="currentColor" strokeOpacity="0.6" />
        <path d="M243 344 V376" stroke="currentColor" strokeOpacity="0.6" />
        <text x="252" y="164" fill="currentColor" opacity="0.7" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="10">
          IN
        </text>
        <text x="252" y="392" fill="currentColor" opacity="0.7" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="10">
          OUT
        </text>
        <text x="48" y="430" fill="currentColor" opacity="0.7" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" letterSpacing="1.4">
          THE LEAK, NOT THE BRIGHTNESS
        </text>
        <polyline
          points="48,500 80,492 120,478 160,456 200,428 240,400 280,378 320,364 372,356"
          fill="none"
          stroke="#c24a1a"
          strokeWidth="1.6"
        />
      </svg>
      <figcaption>Fig. 01 — Light trapped between two mirrors. The gas decides how fast it dies.</figcaption>
    </figure>
  );
}

export function LifSchematic() {
  return (
    <figure className="schematic">
      <svg viewBox="0 0 420 320" role="img" aria-labelledby="lif-title lif-desc">
        <title id="lif-title">Planar laser-induced fluorescence layout</title>
        <desc id="lif-desc">
          A laser is formed into a thin sheet that cuts a jet. A camera at right angles records the fluorescence through a filter.
        </desc>
        <rect x="20" y="20" width="380" height="280" fill="none" stroke="currentColor" strokeOpacity="0.28" />
        <rect x="40" y="196" width="64" height="32" fill="none" stroke="currentColor" />
        <text x="52" y="216" fill="currentColor" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          YAG
        </text>
        <line x1="104" y1="212" x2="168" y2="212" stroke="#c24a1a" />
        <path d="M168 196 L188 228 L168 228 Z" fill="none" stroke="currentColor" />
        <path d="M210 188 L236 236 L210 236 Z" fill="none" stroke="currentColor" />
        <polygon points="236,168 360,196 360,228 236,256" fill="#c24a1a" opacity="0.28" stroke="#c24a1a" />
        <ellipse cx="300" cy="212" rx="28" ry="62" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <text x="286" y="120" fill="currentColor" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          JET
        </text>
        <rect x="268" y="36" width="64" height="28" fill="none" stroke="currentColor" />
        <text x="278" y="54" fill="currentColor" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          ICCD
        </text>
        <path d="M300 64 V150" stroke="currentColor" strokeOpacity="0.8" />
        <path d="M284 150 H316 L300 132 Z" fill="none" stroke="currentColor" />
        <text x="40" y="64" fill="#c24a1a" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11" letterSpacing="1.6">
          SHEET · 90° CAMERA
        </text>
        <text x="40" y="276" fill="currentColor" opacity="0.7" fontFamily="JetBrains Mono, ui-monospace, monospace" fontSize="11">
          NOT A POINT — A FIELD
        </text>
      </svg>
      <figcaption>Fig. 01 — A sheet of light, and a camera that only keeps the glow.</figcaption>
    </figure>
  );
}
