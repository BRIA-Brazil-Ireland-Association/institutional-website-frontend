import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    qualities: [65, 75],
  },
  async redirects() {
    return [
      {
        source: "/pt-BR/report-2026",
        destination: "/pt-BR/relatorio-2026",
        permanent: true,
      },
      {
        source: "/pt-BR/report-2026/event",
        destination: "/pt-BR/relatorio-2026/evento",
        permanent: true,
      },
      {
        source: "/pt-BR/report-2026/event-interest",
        destination: "/pt-BR/relatorio-2026/evento-interesse",
        permanent: true,
      },
      {
        source: "/pt-BR/report-2026/gallery",
        destination: "/pt-BR/relatorio-2026/galeria",
        permanent: true,
      },
      {
        source: "/en/relatorio-2026/galeria",
        destination: "/en/report-2026/gallery",
        permanent: true,
      },
      {
        source: "/en/relatorio-2026",
        destination: "/en/report-2026",
        permanent: true,
      },
      {
        source: "/en/relatorio-2026/evento",
        destination: "/en/report-2026/event",
        permanent: true,
      },
      {
        source: "/en/relatorio-2026/evento-interesse",
        destination: "/en/report-2026/event-interest",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/pt-BR/relatorio-2026",
          destination: "/pt-BR/report-2026",
        },
        {
          source: "/pt-BR/relatorio-2026/evento",
          destination: "/pt-BR/report-2026/event",
        },
        {
          source: "/pt-BR/relatorio-2026/evento-interesse",
          destination: "/pt-BR/report-2026/event-interest",
        },
        {
          source: "/pt-BR/relatorio-2026/galeria",
          destination: "/pt-BR/report-2026/gallery",
        },
      ],
    };
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
