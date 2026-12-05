import { ImageResponse } from "next/og";
import { certifications, person, site } from "@/data/profile";

export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  const cert = certifications[0];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0d1117", padding: 56 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: "#161b22",
            border: "2px solid #30363d",
            borderRadius: 20,
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 24px", background: "#21262d", borderBottom: "2px solid #30363d" }}>
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#ff5f57" }} />
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#febc2e" }} />
            <div style={{ width: 18, height: 18, borderRadius: 9, background: "#28c840" }} />
            <div style={{ marginLeft: 24, color: "#9198a1", fontSize: 24 }}>{`${person.username}@portfolio: ~`}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", padding: "32px 56px", fontSize: 30, color: "#9198a1" }}>
            <div style={{ display: "flex" }}>
              <span style={{ color: "#3fb950" }}>$</span>
              <span style={{ color: "#58a6ff", marginLeft: 16 }}>~</span>
              <span style={{ color: "#e6edf3", marginLeft: 16 }}>whoami</span>
            </div>
            <div style={{ color: "#e6edf3", fontSize: 76, fontWeight: 700, marginTop: 18, letterSpacing: -2 }}>{person.name}</div>
            <div style={{ color: "#3fb950", fontSize: 44, marginTop: 8 }}>{person.role}</div>
            <div style={{ marginTop: 14 }}>{`# ${person.focus}`}</div>
            {cert && <div style={{ marginTop: 10 }}>{`[ok] ${cert.name}`}</div>}
          </div>
          <div style={{ display: "flex", marginTop: "auto", padding: "0 56px 32px", color: "#58a6ff", fontSize: 24 }}>
            {site.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
