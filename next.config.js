/** @type {import('next').NextConfig} */
const nextConfig = {
  // Build a small self-contained server for the Docker image
  output: "standalone",
  // Use this folder as the project root (ignores stray lockfiles in parent folders)
  turbopack: {
    root: __dirname,
  },
}

module.exports = nextConfig
