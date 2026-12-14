import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, it } from 'vitest';
import EntryList from './EntryList.astro';

const entry = (id: string, pubDate: string, description?: string) => ({
  id,
  collection: 'posts',
  data: { title: id, pubDate: new Date(pubDate), description },
});

it('lists entries newest first and shows descriptions only when set', async () => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(EntryList, {
    props: {
      basePath: '/blog/',
      entries: [entry('old', '2020-01-01'), entry('new', '2024-01-01', 'Fresh')],
    },
  });

  const links = [...html.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]);
  expect(links).toEqual(['/blog/new/', '/blog/old/']);
  expect(html.match(/<p>/g)).toHaveLength(1);
  expect(html).toContain('<p>Fresh</p>');
  expect(html).not.toContain('itemprop');
});
