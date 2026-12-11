// Lazy-load and async-decode every image in post Markdown, so long posts load fast.
import { visit } from 'unist-util-visit';

export default function rehypeLazyImages() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img') return;
      node.properties = { loading: 'lazy', decoding: 'async', ...node.properties };
    });
  };
}
