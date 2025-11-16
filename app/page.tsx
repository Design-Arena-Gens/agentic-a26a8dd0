import { YaVisualizer } from "./components/YaVisualizer";

export default function Page() {
  return (
    <main
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100dvh",
        padding: "32px"
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "36px",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 520
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "48px",
            fontWeight: 800,
            letterSpacing: "0.02em"
          }}
        >
          The Art of <span style={{ color: "#2563eb" }}>ya</span>
        </h1>
        <p style={{ margin: 0, fontSize: "18px", lineHeight: 1.7, color: "#334155" }}>
          A tiny kinetic playground that celebrates the joyful punch of a simple syllable.
          Tap the button and bask in a fresh aurora of color.
        </p>
        <YaVisualizer />
      </div>
    </main>
  );
}
