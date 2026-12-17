/** @type {import('next').NextConfig} */
const nextConfig = {
  // 舊網址 301 永久轉址
  async redirects() {
    return [
      { source: "/meeting-bento-taipei", destination: "/meeting-bento", permanent: true },
      { source: "/guide/how-to-choose-meeting-bento", destination: "/guide/taipei-meeting-bento", permanent: true },
    ];
  },
  // 線上點餐頁不索引（頁面保留，LINE／FB 連結照常可進）
  async headers() {
    return [
      { source: "/order", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/order/index.html", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  // 線上點餐頁是 public/order/index.html 的靜態頁
  async rewrites() {
    return [
      { source: "/order", destination: "/order/index.html" },
      { source: "/staff", destination: "/staff/index.html" },
    ];
  },
};

export default nextConfig;
