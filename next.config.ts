import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // The day the site was last built, shown in the footer
    LAST_UPDATED: new Date().toLocaleDateString("en-US", {
      dateStyle: "medium",
      timeZone: "Asia/Kolkata",
    }),
  },
};

export default nextConfig;
