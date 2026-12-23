import type { NextConfig } from "next";

const pdfFiles = ["./assets/fonts/**/*", "./node_modules/pdfkit/js/**/*"];

const nextConfig: NextConfig = {
  serverExternalPackages: ["@react-pdf/renderer"],
  outputFileTracingIncludes: {
    "/api/webhooks/stripe": pdfFiles,
    "/api/admin/orders/[id]": pdfFiles,
    "/api/orders/[id]/download": pdfFiles,
  },
  images: { qualities: [75, 90] },
  webpack: (config) => {
    config.resolve.alias.canvas = false;
    return config;
  },
};

export default nextConfig;
