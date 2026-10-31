const MONTH = new Date().getMonth() + 1;
const IS_SNOW_SEASON = MONTH >= 9 && MONTH <= 12;

const random = (min, max) => Math.random() * (max - min) + min;

const ARM_ANGLES = [0, 60, 120, 180, 240, 300];

function createSnow() {
  return {
    dust: Array.from({ length: 48 }, (_, i) => ({
      id: `dust-${i}`,
      left: random(0, 100),
      size: random(1, 2.4),
      drift: random(-26, 26),
      delay: random(0, 24),
      duration: random(18, 34),
      opacity: random(0.22, 0.48),
    })),
    crystals: Array.from({ length: 16 }, (_, i) => ({
      id: `crystal-${i}`,
      spark: i % 5 === 0,
      left: random(0, 100),
      size: random(8, 14),
      drift: random(-44, 44),
      delay: random(0, 20),
      duration: random(15, 27),
      opacity: random(0.32, 0.65),
      spin: random(18, 38),
      spinDirection: Math.random() > 0.5 ? 'normal' : 'reverse',
      twinkle: random(3.5, 7),
    })),
    bokeh: Array.from({ length: 6 }, (_, i) => ({
      id: `bokeh-${i}`,
      left: random(0, 100),
      size: random(14, 30),
      drift: random(-54, 54),
      delay: random(0, 26),
      duration: random(28, 46),
      opacity: random(0.08, 0.2),
    })),
  };
}

const SNOW = IS_SNOW_SEASON ? createSnow() : null;

function Crystal({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {ARM_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 12 12)`}>
          <line x1="12" y1="12" x2="12" y2="2.6" />
          <line x1="12" y1="6.2" x2="9.8" y2="4.2" />
          <line x1="12" y1="6.2" x2="14.2" y2="4.2" />
        </g>
      ))}
    </svg>
  );
}

function Spark({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.8c.7 5.9 3.6 8.8 9.5 9.5-5.9.7-8.8 3.6-9.5 9.5-.7-5.9-3.6-8.8-9.5-9.5 5.9-.7 8.8-3.6 9.5-9.5Z" />
    </svg>
  );
}

export default function SnowEffect() {
  if (!SNOW) return null;

  return (
    <div className="snow-effect" aria-hidden="true">
      <div className="snow-haze" />

      <div className="snow-layer snow-layer--far">
        {SNOW.dust.map((f) => (
          <span
            key={f.id}
            className="snow-dust"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              '--drift': `${f.drift}px`,
              '--o': `${f.opacity}`,
              animationDelay: `-${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="snow-layer snow-layer--mid">
        {SNOW.crystals.map((f) => (
          <span
            key={f.id}
            className="snow-crystal"
            style={{
              left: `${f.left}%`,
              '--drift': `${f.drift}px`,
              '--o': `${f.opacity}`,
              animationDelay: `-${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          >
            <span
              className="snow-crystal-inner"
              style={{
                animationDuration: `${f.spin}s, ${f.twinkle}s`,
                animationDirection: `${f.spinDirection}, normal`,
              }}
            >
              {f.spark ? <Spark size={f.size} /> : <Crystal size={f.size} />}
            </span>
          </span>
        ))}
      </div>

      <div className="snow-layer snow-layer--near">
        {SNOW.bokeh.map((f) => (
          <span
            key={f.id}
            className="snow-bokeh"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              '--drift': `${f.drift}px`,
              '--o': `${f.opacity}`,
              animationDelay: `-${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
