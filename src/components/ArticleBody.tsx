import React from "react";
import Link from "next/link";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Renders article Markdown to static HTML on the server. */
export default function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div className="article-body">
      <Markdown
        remarkPlugins={[remarkGfm]}
        // react-markdown drops tel: links unless they are let through.
        urlTransform={(url) => (/^(https?:|tel:|mailto:|\/|#)/.test(url) ? url : "")}
        components={{
          a: ({ href = "", children }) => {
            if (href.startsWith("/")) return <Link href={href}>{children}</Link>;
            if (href.startsWith("http")) {
              return (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              );
            }
            return <a href={href}>{children}</a>;
          },
          table: ({ children }) => (
            <div className="article-table">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
