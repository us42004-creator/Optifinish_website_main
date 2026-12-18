import type { MetadataRoute } from 'next';

const PRIVATE = ['/sandbox/', '/wireframe/', '/studio/', '/api/'];
const AGENTS = [
  'Googlebot', 'Bingbot', 'Applebot',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'Claude-Web',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Meta-ExternalAgent', 'CCBot', 'cohere-ai',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE },
      ...AGENTS.map((userAgent) => ({ userAgent, allow: '/', disallow: PRIVATE })),
    ],
    sitemap: 'https://www.optifinish.in/sitemap.xml',
    host: 'https://www.optifinish.in',
  };
}
