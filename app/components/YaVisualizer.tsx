"use client";

import { useCallback, useMemo, useState } from "react";

const palette = [
  "#2563eb",
  "#fb7185",
  "#22c55e",
  "#f97316",
  "#8b5cf6"
];

function generateSparkles(seed: number) {
  return Array.from({ length: 14 }, (_, index) => ({
    key: `${seed}-${index}`,
    size: 14 + (index % 5) * 3,
    rotation: ((seed + index) * 53) % 360,
    hue: palette[(seed + index) % palette.length],
    x: Math.sin((seed + index) * 1.1) * 110,
    y: Math.cos((seed + index) * 1.3) * 80
  }));
}

export function YaVisualizer() {
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 10_000));

  const sparkles = useMemo(() => generateSparkles(seed), [seed]);

  const next = useCallback(() => {
    setSeed((current) => (current * 73 + 97) % 10_000);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: 320,
        height: 320,
        borderRadius: "24px",
        background: "rgba(255, 255, 255, 0.85)",
        boxShadow: "0 30px 80px rgba(15, 23, 42, 0.12)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "24px",
        backdropFilter: "blur(24px)",
        padding: "32px"
      }}
    >
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.key}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${sparkle.x}px, ${sparkle.y}px) rotate(${sparkle.rotation}deg)`,
              width: sparkle.size,
              height: sparkle.size,
              borderRadius: "50%",
              background: sparkle.hue,
              filter: "blur(8px)",
              opacity: 0.35
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            inset: "50% auto auto 50%",
            transform: "translate(-50%, -50%)",
            fontSize: "72px",
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: "#0f172a",
            textShadow: "0 3px 30px rgba(15, 23, 42, 0.28)"
          }}
        >
          ya!
        </div>
      </div>
      <button
        type="button"
        onClick={next}
        style={{
          border: "none",
          borderRadius: "999px",
          padding: "12px 24px",
          fontSize: "16px",
          fontWeight: 600,
          cursor: "pointer",
          background: "linear-gradient(120deg, #2563eb, #ec4899)",
          color: "white",
          boxShadow: "0 18px 30px rgba(59, 130, 246, 0.3)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease"
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.transform = "translateY(-2px)";
          event.currentTarget.style.boxShadow = "0 20px 36px rgba(59, 130, 246, 0.35)";
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.transform = "translateY(0)";
          event.currentTarget.style.boxShadow = "0 18px 30px rgba(59, 130, 246, 0.3)";
        }}
      >
        remix the vibe
      </button>
    </div>
  );
}
