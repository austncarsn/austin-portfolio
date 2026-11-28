interface Props {
  neon: string;
}

export function ScanlineOverlay({ neon }: Props) {
  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 10,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.06) 2px, rgba(0,0,0,0.06) 3px)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage: `radial-gradient(circle, ${neon}14 1px, transparent 1px)`,
          backgroundSize: "18px 18px",
          transition: "background-image 0.8s ease",
        }}
      />
    </>
  );
}
