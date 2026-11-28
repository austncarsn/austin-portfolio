interface Props {
  time: string;
  neon: string;
}

export function StatusBar({ time, neon }: Props) {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "12px 18px 4px",
        fontFamily: "'Orbitron', sans-serif",
        fontSize: "0.55rem",
        letterSpacing: "0.12em",
        color: `${neon}aa`,
      }}
    >
      <span style={{ textShadow: `0 0 8px ${neon}` }}>{time}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {([3, 5, 7, 9] as const).map((h, i) => (
          <div
            key={i}
            style={{
              width: 3,
              height: h,
              background: i < 3 ? neon : `${neon}33`,
              borderRadius: 1,
              boxShadow: i < 3 ? `0 0 4px ${neon}` : "none",
            }}
          />
        ))}
        <span style={{ marginLeft: 4 }}>▮▮</span>
      </div>
    </div>
  );
}
