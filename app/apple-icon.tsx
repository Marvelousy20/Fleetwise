import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#243D32",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 32 32" fill="none">
          <path d="M16 26.5V16.2" stroke="#C8F36B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 16.2L8.2 8.2" stroke="#F4F5F1" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 16.2V7.2" stroke="#C8F36B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 16.2L23.8 8.2" stroke="#F4F5F1" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
