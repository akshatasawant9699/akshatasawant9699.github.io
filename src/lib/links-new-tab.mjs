// Sätteri hast plugin (Astro 7 default Markdown processor): every content link opens in a new tab.
// In-page anchors (href="#...") are left alone so headings and footnotes still jump in place.
// Covers Markdown links (`element` <a>) and raw <a> tags written in MDX (`mdxJsx*Element`).

const TARGET = '_blank';
const REL = 'noopener noreferrer';

function isInPage(href) {
  return typeof href !== 'string' || href === '' || href.startsWith('#');
}

function jsxHref(node) {
  return node.attributes?.find((a) => a.type === 'mdxJsxAttribute' && a.name === 'href')?.value;
}

function hasJsxAttr(node, name) {
  return node.attributes?.some((a) => a.type === 'mdxJsxAttribute' && a.name === name);
}

const jsxVisitor = {
  filter: ['a'],
  visit(node, ctx) {
    if (isInPage(jsxHref(node))) return;
    if (!hasJsxAttr(node, 'target')) ctx.setAttribute(node, 'target', TARGET);
    if (!hasJsxAttr(node, 'rel')) ctx.setAttribute(node, 'rel', REL);
  },
};

export default {
  name: 'links-new-tab',
  element: {
    filter: ['a'],
    visit(node, ctx) {
      if (isInPage(node.properties?.href)) return;
      ctx.setProperty(node, 'target', TARGET);
      ctx.setProperty(node, 'rel', REL);
    },
  },
  mdxJsxTextElement: jsxVisitor,
  mdxJsxFlowElement: jsxVisitor,
};
