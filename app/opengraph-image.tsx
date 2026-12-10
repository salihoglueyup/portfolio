import { ImageResponse } from "next/og";
import { profile } from "@/lib/data/profile";

export const alt = `${profile.name} | ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #030812 55%, #1d6aa8 100%)",
          color: "#f2f7fc",
        }}
      >
        <div style={{ fontSize: 72 }}>{profile.name}</div>
        <div style={{ fontSize: 34, marginTop: 24, color: "#a8ccf0" }}>{profile.title}</div>
      </div>
    ),
    size,
  );
}
