import type { ReactNode } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { cn } from "@workspace/ui/lib/utils"

/*
 * Medium exports a section as `###` and a subsection as `####`, and never uses
 * `##`. The page title is the h1, so those map to h2 and h3 to keep the
 * outline whole.
 */
function Section({ children }: { children?: ReactNode }) {
  return (
    <h2 className="mt-14 mb-[18px] text-[clamp(1.6875rem,2.4vw,2rem)] leading-[1.25] font-medium tracking-[-0.01em] [overflow-wrap:anywhere]">
      {children}
    </h2>
  )
}

function Subsection({ children }: { children?: ReactNode }) {
  return (
    <h3 className="mt-11 mb-4 text-[25px] leading-[1.3] font-medium [overflow-wrap:anywhere]">
      {children}
    </h3>
  )
}

/** Long-form Markdown, set for reading: full-strength text on a 760px measure. */
export function MarkdownBody({ children }: { children: string }) {
  return (
    <div className="text-[19px] leading-[1.65] [overflow-wrap:break-word] md:text-[20px]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: Section,
          h2: Section,
          h3: Section,
          h4: Subsection,
          h5: Subsection,
          h6: Subsection,
          p: ({ children }) => <p className="mt-0 mb-6">{children}</p>,
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {children}
            </a>
          ),
          ul: ({ children }) => (
            <ul className="mb-6 list-disc space-y-3.5 pl-7">{children}</ul>
          ),
          ol: ({ children, start }) => (
            <ol start={start} className="mb-6 list-decimal space-y-3.5 pl-7">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1.5">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-9 rounded-md bg-card px-7 py-6 [&>*:last-child]:mb-0">
              {children}
            </blockquote>
          ),
          code: ({ children, className }) => (
            <code
              className={cn(
                "rounded-[6px] bg-muted px-[7px] py-[3px] font-mono text-[0.84em] [overflow-wrap:anywhere] [font-variant-ligatures:none]",
                className
              )}
            >
              {children}
            </code>
          ),
          // The inline chip is undone here rather than detected in `code`: a
          // fence with no language looks exactly like inline code from there.
          pre: ({ children }) => (
            <pre
              tabIndex={0}
              className="mt-0 mb-7 overflow-x-auto rounded-md bg-card px-7 py-6 text-[17px] leading-[1.6] [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-[1em] [&_code]:[overflow-wrap:normal]"
            >
              {children}
            </pre>
          ),
          img: ({ src, alt }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={typeof src === "string" ? src : ""}
              alt={alt ?? ""}
              className="my-9 h-auto w-full rounded-md"
              loading="lazy"
            />
          ),
          hr: () => <hr className="my-12 border-border" />,
          strong: ({ children }) => (
            <strong className="font-semibold">{children}</strong>
          ),
          table: ({ children }) => (
            <div className="my-9 overflow-x-auto">
              <table className="w-full text-[18px]">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border-b border-border-strong py-3 pr-6 text-left font-medium">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border-b border-border py-3 pr-6 align-top">
              {children}
            </td>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}
