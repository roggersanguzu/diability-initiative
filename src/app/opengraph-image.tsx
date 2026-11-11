import { ImageResponse } from "next/og";
export const alt = "Thrive Disability Initiative | Everyone deserves to thrive";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", background: "#071b39", color: "#fafbf7", padding: 70, display: "flex", flexDirection: "column", justifyContent: "space-between", fontFamily: "sans-serif" }}><div style={{ fontSize: 35, display: "flex", color: "#dfbb50" }}>✳ Thrive Disability Initiative</div><div style={{ display: "flex", flexDirection: "column", fontSize: 76, letterSpacing: -3, lineHeight: 1.15 }}><span>Everyone deserves</span><span style={{ color: "#dfbb50" }}>a chance to thrive.</span></div><div style={{ display: "flex", fontSize: 22 }}>Scholarships · Jobs · Fellowships · Opportunities</div></div>, size);
}
