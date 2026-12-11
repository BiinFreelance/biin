import { ImageResponse } from "next/og";
import { Logo } from "@/components/brand/logo";

export const alt = "BIIN — Digital possibilities";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#741019",
        color: "#f7e4de",
      }}
    >
      <Logo style={{ width: 1000, height: 492 }} />
    </div>,
    size,
  );
}
