/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/dashboard",
        destination: "/dashboard/statistiques",
        permanent: true,
      },
      // {
      //   source: "/dashboard/services/redevance",
      //   destination: "/dashboard/services",
      //   permanent: true,
      // },
      // {
      //   source: "/dashboard/services/demande",
      //   destination: "/dashboard/services",
      //   permanent: true,
      // },
    ];
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
