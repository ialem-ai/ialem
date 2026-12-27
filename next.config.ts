import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* PROVISÓRIO (T-021): prévia do cardápio de um cliente, em public/cherie/index.html.
     Arquivo único, fora do layout do site (sem Pixel) e fora do Google. Sai quando o Junior avisar:
     apagar a pasta public/cherie e estes dois blocos. */
  async rewrites() {
    return [{ source: "/cherie", destination: "/cherie/index.html" }];
  },
  async headers() {
    return [
      {
        source: "/cherie/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
