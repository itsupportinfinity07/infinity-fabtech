import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old site served webmail at /mail. The mailboxes still live on the old hosting.
      { source: "/mail", destination: "https://mail.infinityfabtech.com:2096", permanent: false },
      { source: "/mail/:path*", destination: "https://mail.infinityfabtech.com:2096", permanent: false },
    ];
  },
};

export default nextConfig;
