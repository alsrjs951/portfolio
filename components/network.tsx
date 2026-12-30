"use client";

import { useState } from "react";
import Image from "next/image";
import { Route, RotateCcw } from "lucide-react";

// Positions in the AsterGraph demo illustration's viewBox. The other 510
// entities and 867 relationships are static, only this path is interactive.
const stops = [
  { x: 103, y: 207, name: "공급사 A", dy: 43 },
  { x: 216, y: 129, name: "제주 감귤", dy: -27 },
  { x: 315, y: 249, name: "감귤 기획전", dy: 71 },
  { x: 435, y: 146, name: "서면점", dy: -27 },
  { x: 481, y: 303, name: "해운대점", dy: 43 },
];

export function Network() {
  const [focused, setFocused] = useState(false);

  return (
    <figure className="network" data-focus={focused}>
      <div className="plot" aria-hidden="true">
        <Image
          preload
          className="network-map"
          src="/projects/network.svg"
          alt=""
          width={600}
          height={460}
        />
        <svg viewBox="0 0 600 460" className="route">
          <defs>
            <linearGradient id="path-ink">
              <stop stopColor="#baa3ff" />
              <stop offset="1" stopColor="#5ee8ff" />
            </linearGradient>
          </defs>
          <path
            fill="none"
            stroke="url(#path-ink)"
            strokeWidth="2.4"
            d="M103 207 Q156 120 216 129 Q278 136 315 249 Q342 165 435 146 M315 249 Q388 321 481 303"
          />
          {stops.map(({ x, y, dy, name }, i) => (
            <g
              key={name}
              transform={`translate(${x} ${y})`}
              fill={i < 2 ? "#b19aff" : "#57e9ff"}
            >
              <circle r="13" fillOpacity=".16" />
              <circle r="6.3" stroke="currentColor" strokeWidth="1.8" />
              <text className="node-label" y={dy} textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption>
        <span className="sr-only">
          공급사 A의 제주 감귤이 제철 감귤 기획전을 통해 서면점과 해운대점으로
          연결됩니다.
        </span>
        <span aria-live="polite">
          <a href="#astergraph">AsterGraph</a>
          <span className="plot-note">
            {focused
              ? "감귤 기획전 · 서면점과 해운대점"
              : "시연 데이터 · 개체 515개와 관계 871개"}
          </span>
        </span>
        <button
          type="button"
          className="trace"
          onClick={() => setFocused(!focused)}
        >
          {focused ? <RotateCcw size={16} /> : <Route size={17} />}
          {focused ? "전체 보기" : "경로 추적"}
        </button>
      </figcaption>
    </figure>
  );
}
