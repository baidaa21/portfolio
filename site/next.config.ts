import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // `npm run package` sets STANDALONE=1 to build a self-contained server.js for cPanel "Setup Node.js App".
  // A normal `npm run build` (Hostinger Node.js Apps, which build on their side) keeps the usual `next start`.
  ...(process.env.STANDALONE ? { output: "standalone" as const } : {}),
  // The images are already compressed WebP/JPG. Skipping the on-server optimizer avoids "sharp", whose
  // native binary is built for the machine that runs the build and may not load on the hosting server.
  images: { unoptimized: true },
};

export default nextConfig;
