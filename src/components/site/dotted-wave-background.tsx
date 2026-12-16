/*
 * Abstract black dotted-wave backdrop on a white base.
 *
 * The dot field is generated once with pure maths (no randomness), so the
 * server and client markup match. It is drawn as a static SVG and moves only
 * through CSS transforms, which keeps it cheap. The field is strongest on the
 * right and fades out towards the left through a CSS mask.
 */

const STEP = 22; // distance between dot centres (SVG units)
const COLS = 72;
const ROWS = 45;
const VIEW_W = COLS * STEP; // 1584
const VIEW_H = ROWS * STEP; // 990

/* Darkest first. Higher wave crests get darker, larger dots, which gives a 3D feel. */
const SHADES = ["#c4b5fd", "#8b5cf6", "#4a4a57", "#30303a"];

/** Smooth height field in 0..1 built from two overlapping sine ridges. */
function waveHeight(u: number, v: number): number {
  const a = Math.sin(u * 5.2 + v * 2.4 + 0.6);
  const b = Math.sin(u * 9.5 - v * 3.1 + 1.7);
  return (a * 0.65 + b * 0.35 + 1) / 2;
}

type Buckets = [number, number, number][][];

function buildDots(): Buckets {
  const buckets: Buckets = SHADES.map(() => []);

  for (let j = 0; j <= ROWS; j++) {
    for (let i = 0; i <= COLS; i++) {
      const u = i / COLS;
      const v = j / ROWS;

      // Left part is hidden by the mask, so skip those dots entirely
      if (u < 0.28) continue;

      const h = waveHeight(u, v);
      const x = i * STEP + 26 * Math.sin(v * 6.3 + u * 2.1);
      const y = j * STEP + (h - 0.5) * 170 * (0.3 + u);
      const r = (0.5 + 1.6 * h * h) * (0.5 + 0.4 * u);
      const shade = SHADES.length - 1 - Math.min(SHADES.length - 1, Math.floor(h * SHADES.length));

      buckets[shade].push([
        Math.round(x * 10) / 10,
        Math.round(y * 10) / 10,
        Math.round(r * 10) / 10,
      ]);
    }
  }

  return buckets;
}

const DOTS = buildDots();

export function DottedWaveBackground() {
  return (
    <div
      aria-hidden="true"
      className="site-animated-background pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-25"
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 32%, #000 62%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 32%, #000 62%)",
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMaxYMid slice"
        focusable="false"
      >
        <defs>
          <g id="wave-dots">
            {DOTS.map((group, s) => (
              <g key={SHADES[s]} fill={SHADES[s]}>
                {group.map(([cx, cy, r], k) => (
                  <circle key={k} cx={cx} cy={cy} r={r} />
                ))}
              </g>
            ))}
          </g>
        </defs>

        <use href="#wave-dots" className="wave-drift" />
        <use href="#wave-dots" className="wave-drift-alt" opacity="0.3" />
      </svg>
    </div>
  );
}
