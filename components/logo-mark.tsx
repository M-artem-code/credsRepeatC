function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ")
}

function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M11 4 L4 4 L4 20 L11 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M14 4 L20 4 L20 20 L14 20 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
      <path d="M14 4 L20 20" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <div className={cn("flex select-none items-center gap-2", className)}>
      <span className="flex h-6 w-6 items-center justify-center rounded-[6px] border border-border bg-panel-2 text-foreground">
        <Monogram className="h-3.5 w-3.5" />
      </span>
      <span className="text-[13px] font-medium tracking-tight text-foreground">CODEX-v0</span>
    </div>
  )
}

export function LogoBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-20 w-20 items-center justify-center rounded-full border border-border-strong bg-panel shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
      aria-hidden="true"
    >
      <Monogram className="h-8 w-8 text-foreground" />
    </div>
  )
}
