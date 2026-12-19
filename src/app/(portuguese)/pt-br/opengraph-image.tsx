import { ImageResponse } from "next/og";

export const alt = "Marcelo Farias — IA aplicada e desenvolvimento de software";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07111F",
          color: "#F5F8FC",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#38C7C7",
          }}
        >
          IA aplicada e desenvolvimento de software
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 52,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            Marcelo Pires de Farias
          </div>
          <div style={{ fontSize: 26, color: "#9DABBA", maxWidth: 760 }}>
            Integração de LLMs · Automação · Full-stack
          </div>
        </div>
      </div>
    ),
    size,
  );
}
