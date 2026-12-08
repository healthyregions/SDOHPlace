import { serialize } from "next-mdx-remote/serialize";
import remarkGfm from "remark-gfm";

export const serializeMarkdown = (markdown: string) =>
  serialize(markdown, {
    mdxOptions: { remarkPlugins: [remarkGfm], format: "md" },
  });
