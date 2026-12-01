import type { CSSProperties } from "react";

const rotations = [-4, 2, -2, 3, -3, 1, 4, -1, 2, -2, 3, -4, 1, -2];
const colors = ["red", "ink", "green", "yellow", "blue", "pink"];

type SectionHeadingProps = {
  children: string;
  kicker?: string;
  className?: string;
};

export default function SectionHeading({
  children,
  kicker,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`}>
      {kicker ? <p className="section-kicker">{kicker}</p> : null}
      <h2 className="cutout-title" aria-label={children}>
        {children.split("").map((character, index) => {
          if (character === " ") {
            return (
              <span
                key={`space-${index}`}
                className="cutout-title__space"
                aria-hidden="true"
              />
            );
          }

          const color = colors[index % colors.length];
          const rotation = rotations[index % rotations.length];

          return (
            <span
              key={`${character}-${index}`}
              className={`cutout-title__letter cutout-title__letter--${color}`}
              style={{ "--r": `${rotation}deg` } as CSSProperties}
              aria-hidden="true"
            >
              {character}
            </span>
          );
        })}
      </h2>
    </div>
  );
}
