import type { APIRoute } from 'astro';
import { articleMarkdown, publishedArticles } from '../../data/20261128-2230-knowledge-text';

export async function getStaticPaths() {
  return (await publishedArticles()).map((article) => ({ params: { slug: article.id }, props: { article } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(articleMarkdown(props.article), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
