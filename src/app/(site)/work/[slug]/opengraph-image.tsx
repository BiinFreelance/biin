import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { work } from "@/content/work";

export const alt = "BIIN concept case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export function generateStaticParams() {
  return work.map(({ slug }) => ({ slug }));
}
export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = work.find((item) => item.slug === slug);
  if (!study) notFound();
  const font = await readFile(
    join(process.cwd(), "public/fonts/Poppins-SemiBold.ttf"),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 64,
        background: "#741019",
        color: "#f7e4de",
        fontFamily: "Poppins",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          letterSpacing: 6,
        }}
      >
        <span>BIIN</span>
        <span>CONCEPT STUDY / {study.year}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 104, lineHeight: 1.1 }}>
          {study.client}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 38,
            color: "#fff",
          }}
        >
          {study.result}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 22, letterSpacing: 3 }}>
        {study.tags.join(" / ").toUpperCase()}
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Poppins", data: font, weight: 600, style: "normal" }],
    },
  );
}
