/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Signature images and Excel files are uploaded through server actions.
    serverActions: { bodySizeLimit: "5mb" },
  },
};

export default nextConfig;
