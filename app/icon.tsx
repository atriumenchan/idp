import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0A1220",
          color: "#F7F8FC",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          letterSpacing: 0.5,
          fontFamily: "Georgia",
        }}
      >
        IDB
      </div>
    ),
    size,
  );
}
