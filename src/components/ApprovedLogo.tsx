import React, { useId } from "react";

export type LogoVariant = "colour" | "mono-white" | "mono-black";
export type LogoTagline = "trusted" | "valued" | "none";

interface ApprovedLogoProps {
  variant?: LogoVariant;
  tagline?: LogoTagline;
  markOnly?: boolean;
  className?: string;
}

/**
 * Exact vector reproduction of the approved S Gold logos from:
 * - docs/S Gold Logo Colour + Monochrome.pdf
 * - docs/S Gold Logo Sample 103.pdf
 *
 * Preserves original Bezier geometry, Cinzel wordmark, and colour/monochrome specifications.
 */
export function ApprovedLogo({
  variant = "colour",
  tagline = "valued",
  markOnly = false,
  className = "h-14 w-auto",
}: ApprovedLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `sgold-metallic-${uid}`;

  const isColour = variant === "colour";
  const isWhite = variant === "mono-white";

  const sFill = isColour ? "#0C2226" : isWhite ? "#FFFFFF" : "#0A0A0A";
  const goldSolid = isColour ? "#C69F42" : isWhite ? "#FFFFFF" : "#0A0A0A";
  const elephantFill = isColour ? `url(#${gradId})` : isWhite ? "#FFFFFF" : "#0A0A0A";
  const taglineFill = isColour ? "#1A6763" : isWhite ? "#FFFFFF" : "#0A0A0A";

  const viewBox = markOnly ? "245 140 695 620" : "235 140 710 820";

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="S Gold — Trusted Gold Buyers"
    >
      {isColour && (
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C8A042" />
            <stop offset="45%" stopColor="#DFC26C" />
            <stop offset="100%" stopColor="#C39A3D" />
          </linearGradient>
        </defs>
      )}

      {/* Tusk */}
      <path
        d="M 698.12 425.07 C 737 476.65 788.51 499.27 852.88 490.86 L 852.88 490.86 C 882.97 486.93 906.59 470.91 928.43 448.38 L 928.43 448.38 C 918.59 452.43 910.78 456.08 902.68 458.9 L 902.68 458.9 C 845.96 478.69 792.76 474.05 744.04 436.36 L 744.04 436.36 C 718.65 416.72 699.69 391.59 681.32 365.82 L 681.32 365.82 C 677.99 361.15 674.82 356.36 671.57 351.62 L 671.57 351.62 C 668.48 347.12 665.39 342.61 662.3 338.11 L 662.3 338.11 C 668.23 369.74 678.75 399.37 698.12 425.07 Z"
        fill={elephantFill}
      />

      {/* Lower Cheek / Jaw */}
      <path
        d="M 542.28 368.16 C 547.07 390 563.3 403.35 584.03 412.41 L 584.03 412.41 C 600.97 419.81 618.8 419.44 637.03 419.07 L 637.03 419.07 C 643.63 418.93 650.28 418.8 656.96 419.03 L 656.96 419.03 C 649.78 409.78 643.61 401.35 636.79 393.4 L 636.79 393.4 C 635.09 391.42 631.41 390.23 628.49 389.93 L 628.49 389.93 C 618.79 388.94 608.71 389.74 599.34 387.66 L 599.34 387.66 C 568.04 380.72 550.62 360.55 547.02 327.34 L 547.02 327.34 C 541.2 341.58 539.35 354.83 542.28 368.16 Z"
        fill={elephantFill}
      />

      {/* Elephant Eye */}
      <path
        d="M 658.25 302.33 C 652.96 301.2 648.38 300.12 643.76 299.27 C 637.13 298.06 632.11 294.39 629.62 288.38 C 627.26 282.69 623.81 280.07 616.97 281.47 C 637.22 265.56 651.6 272.87 658.25 302.33 Z"
        fill={goldSolid}
      />

      {/* Signature Serpentine "S" */}
      <path
        d="M 503.8 244.92 C 518.05 230.33 512.62 259.32 519.4 263.69 C 532.81 272.34 541.72 254.9 540.29 242.83 C 531.39 168.15 380.81 142.52 347.83 220.04 C 316.29 294.17 427.61 345.07 475.82 376.48 C 560.19 431.46 633.7 500.3 606.81 612.12 C 575.83 740.95 413.99 790.86 311.81 710.85 C 266.14 675.09 235.67 594.59 278.47 545.97 C 285.72 537.72 302.68 524.48 313.01 533.95 C 256.45 583.34 297.58 669.05 357.39 694.55 C 463.64 739.87 557.86 640.76 520.71 535.23 C 481.85 424.84 257.89 379.82 269.12 254.47 C 280.61 126.34 515.03 105.84 561.93 218.51 C 575.45 251 561.45 303.03 519.26 291.78 C 499.79 286.59 489.62 259.45 503.8 244.92 Z"
        fill={sFill}
      />

      {/* Crown / Forehead */}
      <path
        d="M 550.93 181.87 C 550.93 181.87 561.96 190.88 568.79 206.8 L 568.79 206.8 C 571.46 205.62 632.45 178.25 697.36 267.04 L 697.36 267.04 C 761.29 354.51 789.19 447.2 789.19 447.2 L 789.19 447.2 C 789.19 447.2 798.82 455.16 820.04 454.14 L 820.04 454.14 C 806.57 398.13 765.82 310.42 724.86 254.87 L 724.86 254.87 C 698.05 218.51 660.25 171.9 600.72 171.9 L 600.72 171.9 C 585.59 171.9 569.05 174.91 550.93 181.87 Z"
        fill={elephantFill}
      />

      {/* Curled Trunk */}
      <path
        d="M 743.7 613.18 C 726.09 620.05 698.27 618.44 690.55 595.36 L 690.55 595.36 C 682.82 572.29 710.6 564.98 710.6 564.98 L 710.6 564.98 C 698.37 528.68 637.3 570.79 670.99 623.63 L 670.99 623.63 C 710.3 671.45 763.8 640.05 775.4 633.02 L 775.4 633.02 C 827.08 596.98 823.89 520.13 822.55 503.98 L 822.55 503.98 C 803.61 506.75 788.22 499.64 788.22 499.64 L 788.22 499.64 C 794.73 567.72 761.32 606.31 743.7 613.18 Z"
        fill={elephantFill}
      />

      {!markOnly && (
        <>
          <text
            x="540"
            y="872"
            textAnchor="middle"
            fill={goldSolid}
            style={{
              fontFamily: "var(--font-cinzel), Cinzel, Georgia, serif",
              fontSize: "136px",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            S GOLD
          </text>

          {tagline !== "none" && (
            <g>
              <rect x="265" y="914" width="47" height="6.5" fill={taglineFill} />
              <rect x="765" y="914" width="49" height="6.5" fill={taglineFill} />
              <text
                x="540"
                y="930"
                textAnchor="middle"
                fill={taglineFill}
                style={{
                  fontFamily: "var(--font-montserrat), Montserrat, sans-serif",
                  fontSize: tagline === "trusted" ? "33px" : "35px",
                  fontWeight: 600,
                  letterSpacing: tagline === "trusted" ? "0.06em" : "0.02em",
                }}
              >
                {tagline === "trusted"
                  ? "TRUSTED GOLD BUYERS"
                  : "Your Gold. Valued Right."}
              </text>
            </g>
          )}
        </>
      )}
    </svg>
  );
}
