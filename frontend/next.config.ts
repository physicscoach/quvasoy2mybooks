import type { NextConfig } from "next";

// Backend (Django/DRF) manzili. Devda va prodda bitta origin bo'lishi uchun
// barcha /api/* so'rovlari shu manzilga proksi qilinadi (CORS kerak emas,
// httpOnly cookie muammosiz ishlaydi).
const BACKEND_ORIGIN = process.env.BACKEND_ORIGIN ?? "http://localhost:8000";

const nextConfig: NextConfig = {
  // Docker uchun minimal runtime (standalone server.js)
  output: "standalone",
  // DRF trailing slash talab qiladi; Next default redirectini o'chiramiz
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${BACKEND_ORIGIN}/api/v1/:path*`,
      },
      {
        source: "/media/:path*",
        destination: `${BACKEND_ORIGIN}/media/:path*`,
      },
    ];
  },
  images: {
    // Optimallashtirilgan muqova brauzerda 1 kun keshda (faqat muvaffaqiyatli javob; xato keshlanmaydi)
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
