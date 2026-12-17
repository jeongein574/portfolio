import type { NextConfig } from "next";

// Older page addresses now live as sections on the main pages.
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/research", destination: "/#labs", permanent: false },
      { source: "/cmu", destination: "/#campus", permanent: false },
      { source: "/travel", destination: "/hobbies#travel", permanent: false },
      { source: "/travel/gallery", destination: "/hobbies#photos", permanent: false },
    ];
  },
};

export default nextConfig;
