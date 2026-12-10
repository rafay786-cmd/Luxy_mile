import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  webpack(webpackConfig, { isServer }) {
    if (isServer) {
      // MDX articles render as Server Components and need the React server runtime.
      webpackConfig.module.rules.push({
        test: /\.mdx$/,
        resolve: {
          alias: {
            "react/jsx-runtime$": "next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-runtime",
            "react/jsx-dev-runtime$": "next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime",
          },
        },
      });
    }
    return webpackConfig;
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'" },
      ],
    }];
  },
};

export default createMDX()(config);
