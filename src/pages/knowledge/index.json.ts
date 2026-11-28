import type { APIRoute } from 'astro';
import { articleIndex, publishedArticles } from '../../data/20261128-2230-knowledge-text';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(articleIndex(await publishedArticles())), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
