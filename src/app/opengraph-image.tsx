import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The preview card shown when the site is shared (LinkedIn, X, Slack, ...).
// Same look as the hero: avatar, name, role and tagline on white.

export const alt =
  "Yash Pandey — Founding Engineer at QwikBuild. I architect features, instruct AI agents to write code and verify it by naked eyes.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Instrument Sans as TTF (the image renderer can't read woff2). If it can't be
// fetched, the image falls back to the renderer's built-in font.
async function font(weight: number) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@${weight}`,
    ).then((r) => r.text());
    const url = css.match(
      /src: url\((.+?)\) format\('(?:truetype|opentype)'\)/,
    );
    if (!url) return null;
    return await fetch(url[1]).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function Image() {
  const [avatar, logo, regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "public/yp.svg"), "base64"),
    readFile(join(process.cwd(), "public/qwikbuild.png"), "base64"),
    font(400),
    font(700),
  ]);
  const fonts = [
    regular && { name: "Instrument Sans", data: regular, weight: 400 as const },
    bold && { name: "Instrument Sans", data: bold, weight: 700 as const },
  ].filter((f) => !!f);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 96px",
        background: "#fff",
        fontFamily: "Instrument Sans",
        color: "#000",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        {/* biome-ignore lint/performance/noImgElement: rendered to a PNG, not a page */}
        <img
          src={`data:image/svg+xml;base64,${avatar}`}
          width={132}
          height={132}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 54, letterSpacing: "-0.02em" }}>
            Yash Pandey
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 30,
              color: "#5c5c5c",
            }}
          >
            Founding Engineer at
            {/* biome-ignore lint/performance/noImgElement: rendered to a PNG, not a page */}
            <img
              src={`data:image/png;base64,${logo}`}
              width={124}
              height={34}
              alt=""
            />
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 54,
          fontSize: 54,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
        }}
      >
        <div>I architect features, instruct AI agents</div>
        <div>to write code and verify it by naked eyes</div>
      </div>
      <div
        style={{
          display: "flex",
          marginTop: 56,
          fontSize: 26,
          color: "#5c5c5c",
        }}
      >
        pandeyyash.com
      </div>
    </div>,
    { ...size, fonts },
  );
}
