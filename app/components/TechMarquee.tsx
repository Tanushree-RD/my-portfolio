import type { CSSProperties } from "react";
import { techStack } from "@/app/data/site";

const stickerColors = ["red", "paper", "green", "yellow", "blue", "pink"];

function TechGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="tech-marquee__group" aria-hidden={hidden || undefined}>
      {techStack.map((tech, index) => {
        const color = stickerColors[index % stickerColors.length];
        const rotation = (index % 2 === 0 ? -1 : 1) * (1 + (index % 3));

        return (
          <span
            key={`${tech}-${index}`}
            className={`tech-sticker tech-sticker--${color}`}
            style={{ "--r": `${rotation}deg` } as CSSProperties}
          >
            {tech}
          </span>
        );
      })}
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="tech-marquee" aria-label="Tech stack">
      <div className="tech-marquee__track">
        <TechGroup />
        <TechGroup hidden />
      </div>
    </div>
  );
}
