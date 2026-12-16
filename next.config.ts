import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      {
        source: "/blog/ai-specialist-india.html",
        destination: "/blog/ai-specialist-india",
      },
      {
        source: "/blog/ai-specialist-pune.html",
        destination: "/blog/ai-specialist-pune",
      },
      {
        source: "/blog/ai-agency-pune.html",
        destination: "/blog/ai-agency-pune",
      },
      {
        source: "/games/viper-arena",
        destination: "/sites/shreyasraj-os/games/viper-arena/index.html",
      },
      {
        source: "/games/viper-arena/",
        destination: "/sites/shreyasraj-os/games/viper-arena/index.html",
      },
      {
        source: "/games/fangs-io",
        destination: "/sites/shreyasraj-os/games/fangs-io/index.html",
      },
      {
        source: "/games/fangs-io/",
        destination: "/sites/shreyasraj-os/games/fangs-io/index.html",
      },
      {
        source: "/games/:path*",
        destination: "/sites/shreyasraj-os/games/:path*",
      },
      {
        source: "/assets/:path*",
        destination: "/sites/shreyasraj-os/assets/:path*",
      },
      {
        source: "/favicon.svg",
        destination: "/sites/shreyasraj-os/favicon.svg",
      },
    ];
  },
};

export default nextConfig;
