import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  // Dev and production must not share a build directory.
  //
  // `.next` is committed to git (we build locally and the server just pulls and
  // restarts). That means `next build` runs often — and `next build` wipes `.next`.
  // If `next dev` is running at the same time, its `.next/static/development`
  // folder is deleted mid-flight and it throws
  // `ENOENT ... _buildManifest.js.tmp.*` on every request.
  //
  // Sending dev to its own directory makes the two independent: a production
  // build can never disturb a running dev server, and dev output never pollutes
  // the artifact we commit.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  // better-sqlite3 is a native (.node) addon — Next must require it at runtime
  // instead of trying to bundle it into the server chunk.
  serverExternalPackages: ["better-sqlite3"],
  // Performance optimizations for Lighthouse 95+
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', '@radix-ui/react-accordion', '@radix-ui/react-dialog', 'react-scroll-parallax', 'ogl', 'three', '@react-three/fiber', '@react-three/drei'],
    webpackBuildWorker: true,
    staleTimes: {
      dynamic: 30,   // cache navigations for 30s — reduces repeat-visit latency
      static: 300,
    },
  },


  // Compiler optimizations
  compiler: {
    // Strip console noise in production but KEEP console.error — server-side
    // error logging (including chat-db purge failures) must survive the build.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },

  // Dev indicators configuration
  devIndicators: {
    position: 'bottom-right' as const,
  },

  // Enable React Strict Mode for better development experience
  reactStrictMode: true,
  
  // Image optimization
  images: {
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  
  // Compression and performance
  compress: true,
  poweredByHeader: false,
  
  // SEO and metadata — keep ETags enabled for proper conditional caching
  generateEtags: true,
  
  // Build optimizations - swcMinify is enabled by default in Next.js 15
  
  // Security headers
  async headers() {
    return [
      // Immutable cache for hashed static assets
      {
        source: '/_next/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Security headers for all pages
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },

};

export default withBundleAnalyzer(nextConfig);
