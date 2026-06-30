import { ImageResponse } from "next/og";

export const alt = "이민건 (Mingeon Lee) · AI 개발자 포트폴리오";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_BASE =
  "https://cdn.jsdelivr.net/npm/@fontsource/ibm-plex-sans-kr@5.0.13/files";

async function loadFont(file: string) {
  const res = await fetch(`${FONT_BASE}/${file}`);
  if (!res.ok) throw new Error(`Failed to load font ${file}: ${res.status}`);
  return res.arrayBuffer();
}

const chips = ["온디바이스 AI", "LLM", "RAG", "정보 검색"];

export default async function Image() {
  const [kr700, kr400, lat700, lat400] = await Promise.all([
    loadFont("ibm-plex-sans-kr-korean-700-normal.woff"),
    loadFont("ibm-plex-sans-kr-korean-400-normal.woff"),
    loadFont("ibm-plex-sans-kr-latin-700-normal.woff"),
    loadFont("ibm-plex-sans-kr-latin-400-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          padding: "70px 80px",
          backgroundColor: "#07070b",
          color: "#ededf2",
          fontFamily: "Plex",
        }}
      >
        {/* gradient glows */}
        <div
          style={{
            position: "absolute",
            top: -240,
            right: -160,
            width: 760,
            height: 760,
            backgroundImage:
              "radial-gradient(closest-side, rgba(139,123,255,0.42), rgba(139,123,255,0))",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: -180,
            width: 720,
            height: 720,
            backgroundImage:
              "radial-gradient(closest-side, rgba(34,211,238,0.26), rgba(34,211,238,0))",
          }}
        />

        {/* top row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                backgroundImage: "linear-gradient(135deg, #8b7bff, #22d3ee)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#07070b",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              ML
            </div>
            <div
              style={{
                marginLeft: 20,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 6,
                color: "#a2a2b4",
              }}
            >
              PORTFOLIO
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 999,
              padding: "10px 22px",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2,
              color: "#c9c9d6",
            }}
          >
            AI DEVELOPER
          </div>
        </div>

        {/* middle */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <div
              style={{
                fontSize: 128,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: -2,
              }}
            >
              이민건
            </div>
            <div
              style={{
                marginLeft: 28,
                marginBottom: 16,
                fontSize: 38,
                fontWeight: 400,
                color: "#6c6c81",
              }}
            >
              Mingeon Lee
            </div>
          </div>
          <div
            style={{
              marginTop: 30,
              fontSize: 42,
              fontWeight: 400,
              color: "#cfcfdb",
            }}
          >
            외부 서버 없이 현장에서 동작하는
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 62,
              fontWeight: 700,
              letterSpacing: -1,
              backgroundImage: "linear-gradient(90deg, #a99bff, #22d3ee)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            온디바이스 LLM / RAG 시스템
          </div>
        </div>

        {/* bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex" }}>
            {chips.map((chip) => (
              <div
                key={chip}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginRight: 14,
                  border: "1px solid rgba(255,255,255,0.14)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  borderRadius: 999,
                  padding: "12px 22px",
                  fontSize: 24,
                  fontWeight: 400,
                  color: "#cfcfdb",
                }}
              >
                {chip}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
            }}
          >
            <div style={{ fontSize: 26, fontWeight: 700, color: "#ededf2" }}>
              동아대학교 AI학과
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 22,
                fontWeight: 400,
                color: "#6c6c81",
              }}
            >
              portfolio-five-gold-43.vercel.app
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Plex", data: kr700, weight: 700, style: "normal" },
        { name: "Plex", data: kr400, weight: 400, style: "normal" },
        { name: "Plex", data: lat700, weight: 700, style: "normal" },
        { name: "Plex", data: lat400, weight: 400, style: "normal" },
      ],
    },
  );
}
