import { defineMiddleware } from 'astro:middleware';

// Starlight owns the HTML element. Set the product at build time, before first paint.
export const onRequest = defineMiddleware(async ({ site }, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  let html = await response.text();
  // Pages serves Astro's error page as a file, even with directory URLs.
  if (site) {
    const errorPage = new URL(`${import.meta.env.BASE_URL}404/`, site);
    html = html.replaceAll(errorPage.href, new URL('../404.html', errorPage).href);
  }
  return new Response(html.replace('<html ', '<html data-product="agentcfg" '), response);
});
