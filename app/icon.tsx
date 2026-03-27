import { ImageResponse } from "next/og";

// Image generation metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Favicon generation
export default function Icon() {
  return new ImageResponse(
    // ImageResponse JSX element
    <div
      style={{
        fontSize: 24,
        background: "black",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        borderRadius: "4px",
        fontFamily: "serif",
        fontWeight: "bold",
      }}
    >
      S
    </div>,
    // ImageResponse options
    {
      ...size,
    },
  );
}
