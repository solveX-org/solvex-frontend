const nextConfig = {
  async redirects() {
    return [
      { source: '/work', destination: '/portfolio', permanent: false },
      { source: '/work/:slug', destination: '/portfolio/:slug', permanent: false },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.solvexng.com",
        pathname: '/**',
      },
    ],
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      issuer: {
        and: [/\.(js|ts|md)x?$/]
      },
      use: [
        {
          loader: '@svgr/webpack',
          options: {
            svgo: true,
          },
        },
      ],
    });

    return config;
  },
};

export default nextConfig;

