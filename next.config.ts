import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The admin lives on its own subdomain (separate Vercel project).
      { source: "/admin", destination: "https://admin.infinityfabtech.com", permanent: false },
      { source: "/admin/:path*", destination: "https://admin.infinityfabtech.com", permanent: false },
      // The old site served RainLoop webmail (with Dropbox) at /mail. It still runs on the old
      // hosting in public_html/mail, which mail.infinityfabtech.com serves.
      { source: "/mail", destination: "https://mail.infinityfabtech.com/mail/", permanent: false },
      { source: "/mail/:path*", destination: "https://mail.infinityfabtech.com/mail/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
