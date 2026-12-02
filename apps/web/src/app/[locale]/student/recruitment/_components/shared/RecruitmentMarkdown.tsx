import { P } from "@/app/_components/Paragraph"
import { cn } from "@/lib/utils"
import { Link } from "@armada/shared/i18n/navigation"
import ReactMarkdown from "react-markdown"

export function RecruitmentMarkdown({
  children,
  className
}: {
  children: string
  className?: string
}) {
  if (!children.trim()) return null

  return (
    <div className={cn("prose prose-sm text-licorice max-w-none", className)}>
      <ReactMarkdown
        components={{
          p: ({ children }) => (
            <P className="my-2 leading-7 text-inherit">{children}</P>
          ),
          a: ({ href, children }) =>
            href?.startsWith("/") && !href.startsWith("//") ? (
              <Link href={href}>{children}</Link>
            ) : (
              <a href={href}>{children}</a>
            ),
          ul: ({ children }) => (
            <ul className="list-disc space-y-1 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1 pl-5">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-7">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-bold">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          h1: ({ children }) => (
            <h1 className="mt-4 mb-2 text-lg font-bold">{children}</h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-4 mb-2 text-lg font-bold">{children}</h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-3 mb-2 text-base font-bold">{children}</h3>
          )
        }}>
        {children}
      </ReactMarkdown>
    </div>
  )
}
