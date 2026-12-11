import * as React from "react";
import { MDXRemote, MDXRemoteSerializeResult } from "next-mdx-remote";

type MarkdownProps = {
  source: MDXRemoteSerializeResult;
  className?: string;
};

const EXTERNAL_URL = /^https?:\/\//;

const MarkdownLink = ({
  href = "",
  children,
}: React.AnchorHTMLAttributes<HTMLAnchorElement>): JSX.Element =>
  EXTERNAL_URL.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <a href={href}>{children}</a>
  );

const components = { a: MarkdownLink };

export default function Markdown({
  source,
  className = "",
}: MarkdownProps): JSX.Element {
  return (
    <div
      className={`marker:text-salmonpink [&_ol]:list-decimal [&_ol]:pl-8 [&_ul]:list-disc [&_ul]:pl-8 ${className}`}
    >
      <MDXRemote {...source} components={components} />
    </div>
  );
}
