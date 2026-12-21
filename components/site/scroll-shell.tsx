import type { ReactNode } from "react"

/** Page content scrolls below the fixed nav, so headings and buttons never slide under it. */
export default function ScrollShell({ children }: { children: ReactNode }) {
  return (
    <div id="site-scroll" className="absolute inset-x-0 bottom-0 top-16 overflow-x-clip overflow-y-auto">
      {children}
    </div>
  )
}
