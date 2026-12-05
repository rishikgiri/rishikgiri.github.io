import { ImageResponse } from "next/og";
import { certifications, focusAreas, person, site } from "@/data/profile";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  const cert = certifications[0];
  const initials = person.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 72,
          color: "#e6eaf2",
          background:
            "radial-gradient(700px 380px at 10% 0%, rgba(110,168,255,0.35), transparent 70%), radial-gradient(600px 360px at 95% 10%, rgba(179,157,255,0.3), transparent 70%), #0b1020",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 700,
              color: "#0b1020",
              background: "linear-gradient(135deg, #6ea8ff, #b39dff)",
            }}
          >
            {initials}
          </div>
          {cert && (
            <div style={{ display: "flex", fontSize: 24, color: "#9aa4ba", border: "2px solid #253052", borderRadius: 999, padding: "8px 20px" }}>
              {cert.name}
            </div>
          )}
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 800, marginTop: 48, letterSpacing: -3 }}>{person.name}</div>
        <div style={{ display: "flex", fontSize: 40, color: "#6ea8ff", marginTop: 8 }}>{person.role}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 36 }}>
          {focusAreas.map((f) => (
            <div key={f.title} style={{ display: "flex", fontSize: 24, background: "#182039", border: "2px solid #253052", borderRadius: 12, padding: "10px 18px" }}>
              {f.title}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", marginTop: "auto", fontSize: 26, color: "#9aa4ba" }}>{site.url.replace(/^https?:\/\//, "")}</div>
      </div>
    ),
    size,
  );
}
