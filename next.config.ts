import type { NextConfig } from "next";

// Apps the old site served from public_html on the old hosting (RainLoop webmail, Infinitydrive,
// CRM, brochure files). They still run there, reachable via mail.infinityfabtech.com.
const LEGACY_APPS = ["mail", "drive", "crm", "brochure"];
const LEGACY_HOST = "https://mail.infinityfabtech.com";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The admin lives on its own subdomain (separate Vercel project).
      { source: "/admin", destination: "https://admin.infinityfabtech.com", permanent: false },
      { source: "/admin/:path*", destination: "https://admin.infinityfabtech.com", permanent: false },
      // Nextcloud has its own subdomain and only trusts that host.
      { source: "/cloud", destination: "https://cloud.infinityfabtech.com/", permanent: false },
      { source: "/cloud/:path*", destination: "https://cloud.infinityfabtech.com/:path*", permanent: false },
      ...LEGACY_APPS.flatMap((app) => [
        { source: `/${app}`, destination: `${LEGACY_HOST}/${app}/`, permanent: false },
        { source: `/${app}/:path*`, destination: `${LEGACY_HOST}/${app}/:path*`, permanent: false },
      ]),
    ];
  },
};

export default nextConfig;
