import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";

function rehypeRuleHeadings() {
  return (tree) => {
    const walk = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      node.children = node.children.map((child) => {
        walk(child);
        if (child.type !== "element" || child.tagName !== "h2") return child;
        return {
          type: "element",
          tagName: "div",
          properties: { className: ["rule-heading"], dataHeading: "true" },
          children: [
            {
              type: "element",
              tagName: "div",
              properties: { className: ["rule-heading-line"], ariaHidden: "true" },
              children: [],
            },
            {
              type: "element",
              tagName: "div",
              properties: { className: ["rule-heading-text"] },
              children: [
                {
                  type: "element",
                  tagName: "span",
                  properties: {},
                  children: [child],
                },
              ],
            },
          ],
        };
      });
    };
    walk(tree);
  };
}

export default defineConfig({
  output: "static",
  trailingSlash: "never",
  integrations: [mdx()],
  markdown: {
    processor: unified({ rehypePlugins: [rehypeRuleHeadings] }),
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
  },
});
