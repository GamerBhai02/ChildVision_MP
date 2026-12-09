"use client";

import { useState } from "react";
import { CurvePoint } from "@/lib/whoCurves";
import { GrowthRecord } from "@/lib/growth";

interface GrowthChartProps {
  records: GrowthRecord[];
  curve: CurvePoint[];
  indicator: "hfa" | "wfa" | "bfa" | "hcfa";
  sex: "male" | "female";
}

export default function GrowthChart({ records, curve, indicator, sex }: GrowthChartProps) {
  const [zoomMode, setZoomMode] = useState<"focused" | "full">("focused");
  const [selectedRecordId, setSelectedRecordId] = useState<string | null>(null);

  const validRecords = [...records]
    .filter((r) => {
      if (r.ageInMonths > 60 || r.ageInMonths < 0) return false;
      if (indicator === "hcfa") return (r.headCircumference ?? 0) > 0;
      if (indicator === "hfa") return r.height > 0;
      if (indicator === "wfa") return r.weight > 0;
      return r.bmi > 0;
    })
    .sort((a, b) => a.ageInMonths - b.ageInMonths);

  const getVal = (r: GrowthRecord) => {
    if (indicator === "hfa") return r.height;
    if (indicator === "wfa") return r.weight;
    if (indicator === "hcfa") return r.headCircumference ?? 0;
    return r.bmi;
  };

  const getIndicatorInfo = () => {
    if (indicator === "hfa") {
      return { title: "Height-for-Age", unit: "cm", yLabel: "Height (cm)", defaultMinY: 42, defaultMaxY: 122 };
    }
    if (indicator === "wfa") {
      return { title: "Weight-for-Age", unit: "kg", yLabel: "Weight (kg)", defaultMinY: 2, defaultMaxY: 28 };
    }
    if (indicator === "hcfa") {
      return { title: "Head Circumference-for-Age", unit: "cm", yLabel: "Head Circ. (cm)", defaultMinY: 31, defaultMaxY: 55 };
    }
    return { title: "BMI-for-Age", unit: "kg/m²", yLabel: "BMI (kg/m²)", defaultMinY: 10, defaultMaxY: 23 };
  };

  const info = getIndicatorInfo();

  // Compute X-axis window based on zoom mode
  let minX = 0;
  let maxX = 60;
  if (zoomMode === "focused" && validRecords.length > 0) {
    const minAge = validRecords[0].ageInMonths;
    const maxAge = validRecords[validRecords.length - 1].ageInMonths;
    minX = Math.max(0, Math.floor((minAge - 4) / 3) * 3);
    maxX = Math.min(60, Math.max(minX + 12, Math.ceil((maxAge + 5) / 3) * 3));
  }

  const visibleCurve = (curve || []).filter((pt) => pt.month >= minX && pt.month <= maxX);

  // Compute Y-axis bounds dynamically in focused mode so curves fill the chart nicely
  let minY = info.defaultMinY;
  let maxY = info.defaultMaxY;
  if (zoomMode === "focused" && visibleCurve.length > 0) {
    const curveLow = Math.min(...visibleCurve.map((p) => p.sdMinus3));
    const curveHigh = Math.max(...visibleCurve.map((p) => p.sdPlus3));
    const recVals = validRecords.map(getVal);
    const allLow = recVals.length ? Math.min(curveLow, ...recVals) : curveLow;
    const allHigh = recVals.length ? Math.max(curveHigh, ...recVals) : curveHigh;
    const pad = Math.max(1.5, (allHigh - allLow) * 0.1);
    minY = Math.floor(allLow - pad);
    maxY = Math.ceil(allHigh + pad);
  }

  // SVG Dimensions (generous right padding so SD labels never clip)
  const width = 820;
  const height = 430;
  const paddingLeft = 58;
  const paddingRight = 148;
  const paddingTop = 34;
  const paddingBottom = 52;

  const getXPixel = (month: number) => {
    const chartWidth = width - paddingLeft - paddingRight;
    return paddingLeft + ((month - minX) / Math.max(1, maxX - minX)) * chartWidth;
  };

  const getYPixel = (value: number) => {
    const chartHeight = height - paddingTop - paddingBottom;
    return height - paddingBottom - ((value - minY) / Math.max(1, maxY - minY)) * chartHeight;
  };

  const getCurvePath = (key: keyof CurvePoint) => {
    if (visibleCurve.length === 0) return "";
    return visibleCurve
      .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${getXPixel(pt.month).toFixed(1)} ${getYPixel(pt[key] as number).toFixed(1)}`)
      .join(" ");
  };

  const getCorridorPath = () => {
    if (visibleCurve.length === 0) return "";
    const topPoints = visibleCurve.map((pt) => `${getXPixel(pt.month).toFixed(1)},${getYPixel(pt.sdPlus2).toFixed(1)}`);
    const bottomPoints = [...visibleCurve]
      .reverse()
      .map((pt) => `${getXPixel(pt.month).toFixed(1)},${getYPixel(pt.sdMinus2).toFixed(1)}`);
    return `M ${topPoints.join(" L ")} L ${bottomPoints.join(" L ")} Z`;
  };

  const getChildPath = () => {
    if (validRecords.length === 0) return "";
    return validRecords
      .map((r, idx) => `${idx === 0 ? "M" : "L"} ${getXPixel(r.ageInMonths).toFixed(1)} ${getYPixel(getVal(r)).toFixed(1)}`)
      .join(" ");
  };

  const xStep = maxX - minX <= 18 ? 2 : maxX - minX <= 36 ? 3 : 6;
  const xGridTicks: number[] = [];
  for (let t = minX; t <= maxX; t += xStep) xGridTicks.push(t);
  const yGridTicks = Array.from({ length: 6 }, (_, i) => minY + (i * (maxY - minY)) / 5);

  const inspectedRecord =
    validRecords.find((r, i) => (r.id || `idx-${i}`) === selectedRecordId) ||
    (validRecords.length > 0 ? validRecords[validRecords.length - 1] : null);

  const getZBadge = (r: GrowthRecord) => {
    const z = r.zScores[indicator] ?? 0;
    const cls = r.classifications[indicator]?.label ?? "Normal";
    if (z < -2 || z > 2) return { label: cls, z, color: "#ef4444", bg: "rgba(239,68,68,0.15)" };
    if (Math.abs(z) > 1.5) return { label: cls, z, color: "#f59e0b", bg: "rgba(245,158,11,0.15)" };
    return { label: cls, z, color: "#10b981", bg: "rgba(16,185,129,0.15)" };
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem", width: "100%" }}>
      {/* Top Controls + Legend */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.9rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", color: "#fff", fontWeight: 600 }}>
            <span style={{ width: "14px", height: "4px", borderRadius: "2px", background: "linear-gradient(90deg, #22d3ee, #c084fc)" }} />
            Child ({sex === "male" ? "Boy" : "Girl"})
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "rgba(16, 185, 129, 0.25)", border: "1px solid #10b981" }} />
            Healthy Zone (-2 to +2 SD)
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "14px", height: "2px", background: "#a78bfa" }} />
            50th Median
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: "14px", height: "2px", borderTop: "2px dashed #ef4444" }} />
            ±3 SD Alert
          </span>
        </div>

        {/* Zoom Toggle */}
        <div
          style={{
            display: "flex",
            gap: "0.3rem",
            background: "rgba(5, 6, 11, 0.6)",
            padding: "0.25rem",
            borderRadius: "10px",
            border: "1px solid var(--border-light)",
          }}
        >
          <button
            type="button"
            onClick={() => setZoomMode("focused")}
            style={{
              padding: "0.35rem 0.7rem",
              borderRadius: "7px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.76rem",
              fontWeight: 700,
              background: zoomMode === "focused" ? "var(--primary)" : "transparent",
              color: zoomMode === "focused" ? "#fff" : "var(--text-muted)",
            }}
          >
            Focused Age Zoom
          </button>
          <button
            type="button"
            onClick={() => setZoomMode("full")}
            style={{
              padding: "0.35rem 0.7rem",
              borderRadius: "7px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.76rem",
              fontWeight: 700,
              background: zoomMode === "full" ? "var(--primary)" : "transparent",
              color: zoomMode === "full" ? "#fff" : "var(--text-muted)",
            }}
          >
            Full 0–60m
          </button>
        </div>
      </div>

      {/* Inspected Data Point Banner */}
      {inspectedRecord ? (
        (() => {
          const badge = getZBadge(inspectedRecord);
          const pct = inspectedRecord.percentiles[indicator];
          return (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                padding: "0.75rem 1rem",
                borderRadius: "12px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(139, 92, 246, 0.28)",
                fontSize: "0.84rem",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.9rem" }}>
                <span style={{ fontWeight: 700, color: "#22d3ee" }}>
                  {info.title}: {getVal(inspectedRecord).toFixed(1)} {info.unit}
                </span>
                <span style={{ color: "var(--text-muted)" }}>
                  Age: <strong style={{ color: "#fff" }}>{inspectedRecord.ageInMonths} mo</strong>
                </span>
                <span style={{ color: "var(--text-muted)" }}>
                  Date: <strong style={{ color: "#fff" }}>{new Date(inspectedRecord.dateOfMeasurement).toLocaleDateString()}</strong>
                </span>
                {pct !== undefined && (
                  <span style={{ color: "var(--text-muted)" }}>
                    Percentile: <strong style={{ color: "#fff" }}>{Math.round(pct)}th</strong>
                  </span>
                )}
              </div>
              <span
                style={{
                  padding: "0.25rem 0.65rem",
                  borderRadius: "9999px",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  background: badge.bg,
                  color: badge.color,
                  border: `1px solid ${badge.color}55`,
                }}
              >
                {badge.label} (Z: {badge.z.toFixed(2)})
              </span>
            </div>
          );
        })()
      ) : (
        <div
          style={{
            padding: "0.75rem 1rem",
            borderRadius: "12px",
            background: "rgba(139, 92, 246, 0.08)",
            border: "1px solid rgba(139, 92, 246, 0.25)",
            fontSize: "0.83rem",
            color: "var(--text-muted)",
          }}
        >
          Showing official WHO {sex === "male" ? "Boys" : "Girls"} reference curves ({minX}–{maxX} months). Log a measurement to plot your child&apos;s dot!
        </div>
      )}

      {/* Main SVG Chart */}
      <div style={{ width: "100%", overflowX: "auto" }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{
            width: "100%",
            minWidth: "620px",
            height: "auto",
            background: "rgba(5, 8, 18, 0.72)",
            borderRadius: "14px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
          id={`chart-${indicator}`}
        >
          <defs>
            <linearGradient id="childLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
            <radialGradient id="dotGlow" r="50%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Gridlines */}
          <g stroke="rgba(255,255,255,0.09)" strokeWidth="1">
            {xGridTicks.map((tick) => (
              <line key={`x-${tick}`} x1={getXPixel(tick)} y1={paddingTop} x2={getXPixel(tick)} y2={height - paddingBottom} />
            ))}
            {yGridTicks.map((tick) => (
              <line key={`y-${tick}`} x1={paddingLeft} y1={getYPixel(tick)} x2={width - paddingRight} y2={getYPixel(tick)} />
            ))}
          </g>

          {/* Axes border lines */}
          <line x1={paddingLeft} y1={paddingTop} x2={paddingLeft} y2={height - paddingBottom} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <line x1={paddingLeft} y1={height - paddingBottom} x2={width - paddingRight} y2={height - paddingBottom} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

          {/* Healthy Corridor Fill (+2 SD to -2 SD) */}
          {visibleCurve.length > 0 && (
            <path d={getCorridorPath()} fill="rgba(16, 185, 129, 0.14)" stroke="none" />
          )}

          {/* WHO Reference Curves */}
          {visibleCurve.length > 0 && (
            <g fill="none">
              <path d={getCurvePath("sdPlus3")} stroke="rgba(239, 68, 68, 0.65)" strokeWidth="1.5" strokeDasharray="5 4" />
              <path d={getCurvePath("sdPlus2")} stroke="rgba(16, 185, 129, 0.75)" strokeWidth="1.8" />
              <path d={getCurvePath("median")} stroke="#a78bfa" strokeWidth="2.2" strokeDasharray="6 3" />
              <path d={getCurvePath("sdMinus2")} stroke="rgba(245, 158, 11, 0.75)" strokeWidth="1.8" />
              <path d={getCurvePath("sdMinus3")} stroke="rgba(239, 68, 68, 0.65)" strokeWidth="1.5" strokeDasharray="5 4" />
            </g>
          )}

          {/* Right-side WHO Labels */}
          {visibleCurve.length > 0 && (
            <g fontSize="11" fontFamily="var(--font-display)" fontWeight="700">
              {(() => {
                const lastPt = visibleCurve[visibleCurve.length - 1];
                const labelX = width - paddingRight + 10;
                return (
                  <>
                    <text x={labelX} y={getYPixel(lastPt.sdPlus3) + 4} fill="#fca5a5">+3 SD (High)</text>
                    <text x={labelX} y={getYPixel(lastPt.sdPlus2) + 4} fill="#6ee7b7">+2 SD (Upper Normal)</text>
                    <text x={labelX} y={getYPixel(lastPt.median) + 4} fill="#c4b5fd">50th (Median)</text>
                    <text x={labelX} y={getYPixel(lastPt.sdMinus2) + 4} fill="#fcd34d">-2 SD (Lower Normal)</text>
                    <text x={labelX} y={getYPixel(lastPt.sdMinus3) + 4} fill="#fca5a5">-3 SD (Severe)</text>
                  </>
                );
              })()}
            </g>
          )}

          {/* Child's Growth Line */}
          {validRecords.length > 0 && getChildPath() !== "" && (
            <path
              d={getChildPath()}
              fill="none"
              stroke="url(#childLineGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="drop-shadow(0px 2px 8px rgba(34, 211, 238, 0.45))"
            />
          )}

          {/* Child's Interactive Growth Markers */}
          {validRecords.map((r, idx) => {
            const recKey = r.id || `idx-${idx}`;
            const isSelected = inspectedRecord && (inspectedRecord.id || `idx-${validRecords.indexOf(inspectedRecord)}`) === recKey;
            const cx = getXPixel(r.ageInMonths);
            const cy = getYPixel(getVal(r));
            return (
              <g
                key={`dot-${recKey}`}
                style={{ cursor: "pointer" }}
                onMouseEnter={() => setSelectedRecordId(recKey)}
                onClick={() => setSelectedRecordId(recKey)}
              >
                {isSelected && (
                  <line
                    x1={cx}
                    y1={paddingTop}
                    x2={cx}
                    y2={height - paddingBottom}
                    stroke="rgba(34, 211, 238, 0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                )}
                <circle cx={cx} cy={cy} r={isSelected ? 14 : 10} fill="url(#dotGlow)" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 7 : 5.5}
                  fill="#ffffff"
                  stroke={isSelected ? "#22d3ee" : "#a78bfa"}
                  strokeWidth="3"
                />
                <rect
                  x={cx - 18}
                  y={cy - 26}
                  width="36"
                  height="16"
                  rx="4"
                  fill="rgba(5, 6, 11, 0.88)"
                  stroke="rgba(255,255,255,0.18)"
                />
                <text
                  x={cx}
                  y={cy - 14}
                  fill="#ffffff"
                  fontSize="10.5"
                  fontFamily="var(--font-display)"
                  fontWeight="700"
                  textAnchor="middle"
                >
                  {getVal(r).toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* X Axis Ticks */}
          <g fill="#cbd5e1" fontSize="11" fontFamily="var(--font-display)" textAnchor="middle">
            {xGridTicks.map((tick) => (
              <text key={`label-x-${tick}`} x={getXPixel(tick)} y={height - paddingBottom + 18}>
                {tick}m
              </text>
            ))}
            <text
              x={paddingLeft + (width - paddingLeft - paddingRight) / 2}
              y={height - 10}
              fontSize="12"
              fontWeight="700"
              fill="#94a3b8"
            >
              Age in Months ({minX}m – {maxX}m)
            </text>
          </g>

          {/* Y Axis Ticks */}
          <g fill="#cbd5e1" fontSize="11" fontFamily="var(--font-display)" textAnchor="end">
            {yGridTicks.map((tick) => (
              <text key={`label-y-${tick}`} x={paddingLeft - 10} y={getYPixel(tick) + 4}>
                {tick.toFixed(0)}
              </text>
            ))}
            <text x={14} y={paddingTop - 12} fontSize="12" fontWeight="700" fill="#cbd5e1" textAnchor="start">
              {info.yLabel}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
