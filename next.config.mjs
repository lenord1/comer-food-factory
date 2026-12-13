/** @type {import('next').NextConfig} */
const nextConfig = {
  // 線上點餐頁是 public/order/index.html 的靜態頁
  async rewrites() {
    return [
      { source: "/order", destination: "/order/index.html" },
      { source: "/staff", destination: "/staff/index.html" },
    ];
  },
};

export default nextConfig;
