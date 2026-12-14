import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Nav from './Nav.astro';

async function currentLinks(path: string) {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Nav, {
    request: new Request(`https://beutner.dev${path}`),
  });
  return [...html.matchAll(/<a href="([^"]+)" aria-current="page"/g)].map((m) => m[1]);
}

describe('Nav', () => {
  it.each([
    ['/', ['/']],
    ['/blog/', ['/blog/']],
    ['/blog/some-post/', ['/blog/']],
    ['/snippets/some-snippet/', ['/snippets/']],
    ['/404', []],
  ])('marks the current section for %s', async (path, expected) => {
    expect(await currentLinks(path)).toEqual(expected);
  });
});
