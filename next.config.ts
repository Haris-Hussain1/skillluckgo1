import type { NextConfig } from "next";

function getWooImageHost() {
  const baseUrl =
    process.env.WC_BASE_URL ||
    process.env.NEXT_PUBLIC_WC_URL ||
    "http://127.0.0.1/skillluckgo-wp/wp-json/wc/v3";

  try {
    return new URL(baseUrl).hostname;
  } catch {
    return null;
  }
}

const wooImageHost = getWooImageHost();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
      },
      ...(wooImageHost
        ? [
            {
              protocol: "http" as const,
              hostname: wooImageHost,
            },
            {
              protocol: "https" as const,
              hostname: wooImageHost,
            },
          ]
        : []),
    ],
  },
};

export default nextConfig;
