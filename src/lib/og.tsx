import { ImageResponse } from "next/og";

// Branded share image (WhatsApp, Facebook, LinkedIn previews) for any page.
export const ogSize = { width: 1200, height: 630 };

// Fetches just the glyphs needed from Google Fonts; falls back to the default
// font if the request fails, so the build never breaks over it.
async function loadFont(weight: number, italic: boolean, text: string) {
  try {
    const family = `Cormorant+Garamond:${italic ? "ital," : ""}wght@${italic ? "1," : ""}${weight}`;
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export async function shareImage({ title, subtitle }: { title: string; subtitle?: string }) {
  const tagline = "Quality cookware. Healthier cooking.";
  const footer = "CERAMIC COOKWARE · DESIGNED IN GERMANY · MALTA";
  const [regular, italic] = await Promise.all([
    loadFont(300, false, `SANA${title}${footer}`),
    loadFont(400, true, `${tagline}${subtitle ?? ""}`),
  ]);
  const fonts = [
    regular && { name: "Cormorant", data: regular, weight: 300 as const, style: "normal" as const },
    italic && { name: "Cormorant", data: italic, weight: 400 as const, style: "italic" as const },
  ].filter((f) => f !== null && f !== undefined);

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
          background: "#e3e9df",
          color: "#1a1a1a",
          fontFamily: "Cormorant",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 18, fontWeight: 300 }}>SANA</div>
        <div style={{ fontSize: 26, fontStyle: "italic", color: "#5f5f5f", marginTop: 4 }}>{tagline}</div>
        <div style={{ width: 80, height: 2, background: "#9c7a4d", margin: "44px 0" }} />
        <div style={{ fontSize: 76, fontWeight: 300, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        {subtitle && (
          <div style={{ fontSize: 34, fontStyle: "italic", color: "#5f5f5f", marginTop: 20 }}>{subtitle}</div>
        )}
        <div style={{ position: "absolute", bottom: 48, fontSize: 18, fontWeight: 300, fontStyle: "normal", letterSpacing: 6, color: "#9c7a4d" }}>
          {footer}
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
