// ============================================================
// GAMBAR PERKONGSIAN (OPEN GRAPH)
// Fail: app/opengraph-image.tsx
//
// Bila Afif hantar pautan portfolio ini dalam WhatsApp, Telegram,
// LinkedIn atau Discord, gambar inilah yang keluar. Tanpa fail
// ini, yang keluar hanya kotak kosong.
//
// Next.js jana gambar ini sendiri daripada kod di bawah — tak
// perlu pasang apa-apa pakej baharu.
//
// PENTING: gambar ini dilukis oleh enjin ringkas, bukan browser
// penuh. Jadi setiap <div> yang ada lebih daripada satu anak
// MESTI ada display: "flex". Kalau tidak ia akan gagal.
// ============================================================

import { ImageResponse } from "next/og";

import { site } from "./site";

export const alt = "AFIF LABS — cloud and DevOps in training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TAGS = ["LINUX", "CONTAINERS", "CI/CD", "AWS", "TERRAFORM"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          backgroundColor: "#07080b",
          border: "16px solid #35e0c8",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            color: "#ffc857",
          }}
        >
          CLOUD / DEVOPS IN TRAINING
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 118,
            fontWeight: 700,
            letterSpacing: -2,
            color: "#eef2f7",
          }}
        >
          {site.name}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 14,
            fontSize: 40,
            color: "#35e0c8",
          }}
        >
          {site.owner}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            lineHeight: 1.4,
            color: "#a8b4c4",
          }}
        >
          Computer engineering student learning by building things that run.
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            marginTop: 40,
          }}
        >
          {TAGS.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 20px",
                fontSize: 24,
                letterSpacing: 2,
                color: "#35e0c8",
                border: "3px solid #1d6f65",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}