/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静的出力設定を削除
  // output: "export",
  // distDir: "out",

  // 画像の最適化を有効にする（SSR/ISRモードでは必要）
  images: {
    // unoptimized: true,  // この行を削除または false に設定
  },

  async redirects() {
    return [
      {
        source: '/blog/digital-namecard',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/legal/terms',
        destination: 'https://app.sns-share.com/legal/terms',
        permanent: true,
      },
      {
        source: '/support/contact',
        destination: 'https://app.sns-share.com/support/contact',
        permanent: false,
      },
      {
        source: '/partner',
        destination: 'https://app.sns-share.com/partner',
        permanent: false,
      },
      {
        source: '/partner/:path*',
        destination: 'https://app.sns-share.com/partner/:path*',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;