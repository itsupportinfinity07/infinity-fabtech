import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old site served webmail at /mail. The mailboxes still live on the old hosting.
      { source: "/mail", destination: "https://webmail.infinityfabtech.com", permanent: false },
      { source: "/mail/:path*", destination: "https://webmail.infinityfabtech.com", permanent: false },
    ];
  },
};

export default nextConfig;
