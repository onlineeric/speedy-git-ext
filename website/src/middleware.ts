import { defineMiddleware } from 'astro:middleware';

const LINK = /<a\s[^>]*>/g;

/** Links to other websites open in a new tab, on every page; links within this one stay in the same tab. */
export const onRequest = defineMiddleware(async ({ site }, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.startsWith('text/html')) return response;
  const html = (await response.text()).replace(LINK, (tag) => {
    const href = /\shref="(https?:\/\/[^"]*)"/.exec(tag)?.[1];
    if (!href || new URL(href).origin === site?.origin || /\starget=/.test(tag)) return tag;
    return tag.replace(/^<a/, '<a target="_blank" rel="noopener"');
  });
  return new Response(html, response);
});
