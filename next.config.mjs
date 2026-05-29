const nextConfig = {
  output: 'export',
  basePath: '/page',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

// Cloudflare Worker note:
// Keep the /page prefix when proxying to Cloudflare Pages.
// onbreak.ai/page/ja/ should map to onbreak-lp.pages.dev/page/ja/.
// Do not strip it with code like target.pathname = url.pathname.replace(/^\/page/, '').

export default nextConfig;
