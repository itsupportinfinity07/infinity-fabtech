import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The admin lives on its own subdomain (separate Vercel project).
      { source: "/admin", destination: "https://admin.infinityfabtech.com", permanent: false },
      { source: "/admin/:path*", destination: "https://admin.infinityfabtech.com", permanent: false },
      // The old site served webmail at /mail. The mailboxes still live on the old hosting.
      { source: "/mail", destination: "https://webmail.infinityfabtech.com", permanent: false },
      { source: "/mail/:path*", destination: "https://webmail.infinityfabtech.com", permanent: false },
    ];
  },
};

export default nextConfig;
