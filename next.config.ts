import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ejmpxawxwapumcmkdcrx.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async redirects() {
    return [
      // Retired Dec 6, 2026: the standalone Groundwork program (men's
      // half-day, created 2026, never held) is retired in favor of Less
      // Talk, More Horse. Permanent redirects cover the whole tree; the
      // program's pages are deleted, so no subroute can survive.
      {
        source: '/groundwork',
        destination: '/less-talk-more-horse',
        permanent: true,
      },
      {
        source: '/groundwork/:path*',
        destination: '/less-talk-more-horse',
        permanent: true,
      },
      // Redirect old EAL URLs to new structure
      {
        source: '/eal',
        destination: '/experiences',
        permanent: true,
      },
      {
        source: '/programs',
        destination: '/experiences',
        permanent: true,
      },
      {
        source: '/eal/no-reins',
        destination: '/no-reins',
        permanent: true,
      },
      {
        source: '/eal/corporate',
        destination: '/corporate',
        permanent: true,
      },
      {
        source: '/eal/mustang',
        destination: '/mustang',
        permanent: true,
      },
      {
        source: '/eal/about',
        destination: '/about/dawn',
        permanent: true,
      },
      {
        source: '/eal/contact',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/eal/womens-retreat/:path*',
        destination: '/no-reins/:path*',
        permanent: true,
      },
      // Redirect old lesson URL to new
      {
        source: '/lessons/new-to-horses',
        destination: '/lessons#at-decode',
        permanent: true,
      },
      // Dec 2026: "Decode the Desire" / "Decode the Noise" names retired in
      // favor of plain service names (Dawn, Dec 6, 2026). The at-decode /
      // at-your-barn pages later merged into the single /lessons page, so
      // all of these now land on the matching section anchor.
      {
        source: '/lessons/decode-the-desire',
        destination: '/lessons#at-decode',
        permanent: true,
      },
      {
        source: '/lessons/decode-the-noise',
        destination: '/lessons#at-your-barn',
        permanent: true,
      },
      {
        source: '/lessons/at-decode',
        destination: '/lessons#at-decode',
        permanent: true,
      },
      {
        source: '/lessons/at-your-barn',
        destination: '/lessons#at-your-barn',
        permanent: true,
      },
      // Dec 2026: summer camp retired (Dawn, Dec 6, 2026). The camp pages
      // are gone; send every camp URL to kids lessons so nothing 404s.
      {
        source: '/summer-camp',
        destination: '/kids-lessons',
        permanent: true,
      },
      {
        source: '/summer-camp/:path*',
        destination: '/kids-lessons',
        permanent: true,
      },
      // Dec 2026: kids booking consolidated into the single /kids-lessons/book hub.
      {
        source: '/kids-lessons/book/private',
        destination: '/kids-lessons/book',
        permanent: true,
      },
      {
        source: '/kids-lessons/book/small-group',
        destination: '/kids-lessons/book',
        permanent: true,
      },
      {
        source: '/kids-lessons/book/homeschool',
        destination: '/kids-lessons/book',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
