import type { NextConfig } from "next";

const apiOrigin = (() => {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SNP_API_URL ?? "");
    return url.protocol === "https:" ? ` ${url.origin}` : "";
  } catch {
    return "";
  }
})();

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Content-Security-Policy",
    value: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'${apiOrigin}; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'self'`,
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/webp"],
    qualities: [75, 90, 92, 95],
    deviceSizes: [390, 640, 828, 1080, 1200, 1600, 1920, 2048],
    imageSizes: [64, 128, 256, 384, 512],
    minimumCacheTTL: 86400,
  },
  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/policy", permanent: true },
      { source: "/school-policy", destination: "/policy", permanent: true },
      { source: "/website-terms", destination: "/policy", permanent: true },
      { source: "/school-privacy", destination: "/privacy", permanent: true },
      { source: "/website-privacy", destination: "/privacy", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        source: "/images/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
