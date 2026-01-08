/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "http://localhost:3000",
    "http://192.168.100.11:3000",
  ],
  turbopack: {
    // ensure Turbopack uses the project root (prevents inferred-root warnings)
    root: __dirname,
  },
};

module.exports = nextConfig;
