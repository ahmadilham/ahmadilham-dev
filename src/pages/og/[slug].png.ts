import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderOg } from '../../lib/og';

// One preview image per published note, plus `home` for the front page.
export async function getStaticPaths() {
  const notes = (await getCollection('notes', ({ data }) => !data.draft))
    .filter(({ data }) => !data.image)
    .map((note) => ({
      params: { slug: note.id },
      props: { title: note.data.title, eyebrow: note.data.topic },
    }));
  return [
    ...notes,
    {
      params: { slug: 'home' },
      props: {
        title: 'Field notes on software engineering and engineering leadership',
        eyebrow: 'ahmadilham.dev',
      },
    },
  ];
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOg(props.title, props.eyebrow), {
    headers: { 'Content-Type': 'image/png' },
  });
