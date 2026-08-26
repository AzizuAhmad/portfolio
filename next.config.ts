import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Izinkan next/image mengoptimalkan aset SVG lokal (mockup showcase).
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
