"use client"

import { Check, Copy } from "lucide-react"
import { useEffect, useState } from "react"

export function CitationBlock({ citation }: { citation: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(citation)
      setCopied(true)
    } catch {
      // Clipboard blocked (insecure context or denied permission), and the BibTeX
      // is on screen and selectable, so leave the label alone.
      setCopied(false)
    }
  }

  return (
    <div>
      <pre
        tabIndex={0}
        aria-label="BibTeX citation"
        className="m-0 overflow-x-auto rounded-md bg-card px-7 py-6 font-mono text-[16px] leading-[1.7]"
      >
        {citation}
      </pre>
      <button
        type="button"
        onClick={copy}
        className="mt-4 inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-border-strong px-[22px] text-[17px] font-medium transition-colors duration-200 hover:border-primary"
      >
        {copied ? (
          <>
            <Check className="size-4 shrink-0 text-primary" aria-hidden />
            Copied
          </>
        ) : (
          <>
            <Copy className="size-4 shrink-0" aria-hidden />
            Copy BibTeX
          </>
        )}
      </button>
    </div>
  )
}
