import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, rgba(244,166,90,1) 0%, rgba(247,197,140,1) 52%, rgba(151,201,180,1) 100%)",
          borderRadius: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            height: 38,
            width: 38,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 14,
            background: "rgba(47,35,27,0.92)",
            color: "#fff7ee",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          P
        </div>
      </div>
    ),
    size,
  );
}
