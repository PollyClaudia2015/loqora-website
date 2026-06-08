import { useState } from "react";
import logoIcon from "@/assets/loqora-logo.png";

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function Logo({ size = 44, showWordmark = true }: LogoProps) {
  const [hover, setHover] = useState(false);

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative shrink-0 rounded-full overflow-hidden flex items-center justify-center"
        style={{ width: size, height: size }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          src={logoIcon}
          alt="LOQORA"
          className="object-contain will-change-transform"
          style={{
            width: size * 2,
            height: size * 2,
            transform: hover ? "rotate(-180deg)" : "rotate(0deg)",
            transformOrigin: "50% 50%",
            transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <div className="absolute inset-0 rounded-full ring-1 ring-white/10 pointer-events-none" />
      </div>
      {showWordmark && (
        <span className="font-bold tracking-[0.18em] text-[13px] md:text-sm leading-none text-white">
          LOQ<span style={{ color: "#A8E63A" }}>O</span>RA<sup className="text-[0.55em] ml-0.5 font-medium">®</sup>
        </span>
      )}
    </div>
  );
}
