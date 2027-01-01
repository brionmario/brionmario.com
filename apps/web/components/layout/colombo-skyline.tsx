import type { ReactNode } from "react"

/** Mixed into the page rather than see-through, so overlaps stay clean. */
const tone = (percent: number) =>
  `color-mix(in oklab, var(--foreground) ${percent}%, var(--background))`

const SEA = 236

/** Plain blocks behind the landmarks: [x, width, height]. */
const BACKDROP = [
  [0, 46, 40],
  [40, 34, 62],
  [82, 52, 48],
  [128, 30, 78],
  [166, 48, 56],
  [222, 36, 88],
  [262, 54, 60],
  [322, 30, 74],
  [360, 52, 50],
  [470, 40, 92],
  [516, 54, 66],
  [690, 44, 78],
  [738, 30, 58],
  [836, 42, 84],
  [1004, 46, 98],
  [1056, 36, 70],
  [1098, 50, 86],
  [1152, 48, 54],
] as const

/** A few lights left on: [x, y]. */
const WINDOWS = [
  [138, 172],
  [146, 190],
  [236, 164],
  [244, 182],
  [434, 168],
  [434, 194],
  [448, 180],
  [596, 140],
  [596, 166],
  [610, 152],
  [642, 158],
  [656, 134],
  [656, 184],
  [850, 168],
  [862, 186],
  [958, 128],
  [958, 152],
  [970, 176],
  [1018, 156],
  [1030, 174],
  [1112, 168],
  [1126, 186],
] as const

/** Steps through the windows out of order, so lights come on all over town. */
const isLit = (index: number, share: number) =>
  ((index * 7) % WINDOWS.length) / WINDOWS.length < share

/** [x, height, lean] */
const PALMS = [
  [24, 42, 6],
  [52, 32, -5],
  [300, 38, -6],
  [324, 48, 7],
  [1076, 36, -6],
  [1168, 46, 6],
  [1188, 34, -4],
] as const

/**
 * Colombo from the sea, drawn rather than photographed so it takes the theme's
 * colours. Left to right: the Bank of Ceylon tower, the World Trade Center
 * twins, the Lotus Tower and Altair, with the Galle Face palms in front.
 *
 * `sky` goes behind the buildings, `street` goes in front of them, and `lit` is the share of the windows with a light on.
 */
export function ColomboSkyline({
  className,
  sky,
  street,
  lit = 1,
}: {
  className?: string
  sky?: ReactNode
  street?: ReactNode
  lit?: number
}) {
  return (
    <svg
      viewBox="0 0 1200 250"
      aria-hidden
      focusable="false"
      className={className}
    >
      {sky}

      <g fill={tone(7)}>
        {BACKDROP.map(([x, width, height]) => (
          <rect
            key={x}
            x={x}
            y={SEA - height}
            width={width}
            height={height + 2}
          />
        ))}
      </g>

      <g fill={tone(16)}>
        {/* Bank of Ceylon: a round tower under a flat crown. */}
        <path d="M418 238V142q0-5 5-5h34q5 0 5 5v96z" />
        <rect x="424" y="130" width="32" height="5" rx="1.5" />

        {/* World Trade Center: twins, each with a stepped top and a mast. */}
        <path d="M584 238V124l7-9h23l7 9v114z" />
        <path d="M632 238V124l7-9h23l7 9v114z" />
        <path d="M601.5 115V96h2v19zM649.5 115V96h2v19z" />
        <rect x="574" y="214" width="106" height="24" />

        {/* Lotus Tower: a flared foot, a thin stem, the bud, then the mast. */}
        <path d="M776 238q16-12 18-44l2-96h8l2 96q2 32 18 44z" />
        <path d="M795 102q-16-10-20-31 9 3 12 8-1-12 3-21 7 6 10 14 3-8 10-14 4 9 3 21 3-5 12-8-4 21-20 31z" />
        <path d="M797 62l1.8-46h2.4L803 62z" />

        {/* Altair: one tower upright, the other leaning on its shoulder. */}
        <path d="M948 238V98l34-10v150z" />
        <path d="M890 238l52-116 10-4v40l-32 80z" />
      </g>

      <g fill="var(--primary)" opacity="0.75">
        {WINDOWS.map(([x, y], index) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="4"
            height="6"
            rx="0.5"
            className="transition-opacity duration-1000"
            opacity={isLit(index, lit) ? 1 : 0}
          />
        ))}
        <circle cx="800" cy="15" r="2.5" />
      </g>

      {/* Galle Face Green, its palms, and the sea. */}
      <path d={`M0 ${SEA - 4}H1200V250H0z`} fill={tone(20)} />
      {PALMS.map(([x, height, lean]) => (
        <g
          key={x}
          transform={`translate(${x} ${SEA - 3})`}
          fill="none"
          stroke={tone(26)}
          strokeLinecap="round"
        >
          <path
            d={`M0 0Q0 ${-height * 0.6} ${lean} ${-height}`}
            strokeWidth="2.2"
          />
          <path
            transform={`translate(${lean} ${-height})`}
            strokeWidth="2.6"
            d="M0 0q-8-7-16 1M0 0q-9-1-13 9M0 0q-4-9-11-10M0 0q8-7 16 1M0 0q9-1 13 9M0 0q4-9 11-10"
          />
        </g>
      ))}
      <path
        d="M90 243h70M240 246h44M392 242h96M560 246h60M742 242h116M900 246h70M1020 242h84"
        stroke="var(--primary)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {street}
    </svg>
  )
}
