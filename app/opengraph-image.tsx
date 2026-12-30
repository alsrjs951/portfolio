import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = "AI 개발자 이민건 · 지식그래프, RAG, AI 신뢰성 평가";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const fontFolder = join(
    process.cwd(),
    "node_modules/pretendard/dist/web/static/woff-subset",
  );
  const [bold, regular, graph] = await Promise.all([
    readFile(join(fontFolder, "Pretendard-Bold.subset.woff")),
    readFile(join(fontFolder, "Pretendard-Regular.subset.woff")),
    readFile(join(process.cwd(), "public/projects/network.svg"), "base64"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        backgroundColor: "#07070b",
        color: "#f4f4fb",
        fontFamily: "Pretendard",
        paddingLeft: 76,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 515 }}>
        <div style={{ display: "flex", fontWeight: 700, alignItems: "center" }}>
          <span style={{ fontSize: 94 }}>{profile.name}</span>
          <span
            style={{
              fontSize: 35,
              color: "#b09bff",
              marginLeft: 20,
              paddingTop: 33,
            }}
          >
            {profile.role}
          </span>
        </div>
        <div style={{ fontSize: 46, marginTop: 34, fontWeight: 700 }}>
          지식그래프와 RAG로
        </div>
        <div style={{ fontSize: 46, fontWeight: 700 }}>
          업무용 AI를 만듭니다.
        </div>
        <div style={{ fontSize: 26, color: "#65dfef", marginTop: 54 }}>
          트라이톤 AI 신뢰성 해커톤 최종 6위
        </div>
      </div>
      <img
        src={`data:image/svg+xml;base64,${graph}`}
        width={586}
        height={450}
        alt=""
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Pretendard", data: bold, weight: 700 },
        { name: "Pretendard", data: regular, weight: 400 },
      ],
    },
  );
}
