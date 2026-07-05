"use client"

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import {
  Check,
  ChevronDown,
  ChevronRight,
  FileCode2,
  Home,
  LayoutGrid,
  Menu as MenuIcon,
  MessageSquare,
  Mic,
  Plus,
  Search,
  Settings2,
  Sparkles,
  X,
} from "lucide-react"
import { LogoMark } from "@/components/logo-mark"
import type { ChatEntry, ModelOption, ProjectOption } from "@/lib/types"

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ")
}

const MODELS: ModelOption[] = ["CODEX Max", "CODEX Pro", "CODEX Mini"]
const PROJECTS: ProjectOption[] = ["Personal", "Work", "Research"]

function Menu({
  trigger,
  children,
  align = "start",
  className,
}: {
  trigger: (args: { open: boolean; toggle: () => void }) => ReactNode
  children: ReactNode
  align?: "start" | "end"
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    function onPointerDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    function onKey(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }

    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative" onClick={(e) => e.stopPropagation()}>
      {trigger({ open, toggle: () => setOpen((value) => !value) })}
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute bottom-full z-50 mb-2 min-w-[168px] overflow-hidden rounded-lg border border-border bg-elevated p-1 shadow-xl shadow-black/50",
            align === "end" ? "right-0" : "left-0",
            className,
          )}
          onClick={() => setOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  )
}

function MenuItem({
  children,
  selected,
  onSelect,
}: {
  children: ReactNode
  selected?: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={selected}
      onClick={onSelect}
      className="focus-ring flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-1.5 text-left text-[13px] text-foreground transition-colors hover:bg-panel-2"
    >
      <span>{children}</span>
      {selected && <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />}
    </button>
  )
}

type NavKey = "home" | "projects" | "chats" | "design-systems" | "templates"

const NAV: { key: NavKey; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { key: "home", label: "Home", icon: Home },
  { key: "projects", label: "Projects", icon: LayoutGrid },
  { key: "chats", label: "Chats", icon: MessageSquare },
  { key: "design-systems", label: "Design Systems", icon: Sparkles },
  { key: "templates", label: "Templates", icon: FileCode2 },
]

function Sidebar({
  chats,
  search,
  onSearchChange,
  onNewChat,
}: {
  chats: ChatEntry[]
  search: string
  onSearchChange: (value: string) => void
  onNewChat: () => void
}) {
  const [active, setActive] = useState<NavKey>("home")

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto px-3 py-4">
      <div className="flex items-center gap-2 px-1">
        <div className="flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-panel-2 text-[11px] font-semibold text-foreground">
          C0
        </div>
        <button
          type="button"
          className="focus-ring flex min-w-0 items-center gap-1 rounded-md px-1 py-0.5 text-[13px] font-medium text-foreground hover:bg-panel-2"
        >
          <span className="truncate">{"codex-v0's projects"}</span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Workspace settings"
          className="focus-ring ml-auto flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-panel-2 hover:text-foreground"
        >
          <Settings2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-stretch gap-1">
        <button
          type="button"
          onClick={onNewChat}
          className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-3 py-2 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:bg-primary/80"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          New Chat
        </button>
        <button
          type="button"
          aria-label="New chat options"
          onClick={onNewChat}
          className="focus-ring flex w-9 items-center justify-center rounded-md bg-primary text-primary-foreground transition-colors hover:bg-primary/90 active:bg-primary/80"
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="relative">
        <Search
          className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint-foreground"
          aria-hidden="true"
        />
        <label htmlFor="sidebar-search" className="sr-only">
          Search chats
        </label>
        <input
          id="sidebar-search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search"
          className="focus-ring w-full rounded-md border border-border bg-panel py-1.5 pl-8 pr-2 text-[13px] text-foreground placeholder:text-faint-foreground transition-colors hover:border-border-strong focus-visible:border-accent"
        />
      </div>

      <nav className="flex flex-col gap-0.5" aria-label="Primary">
        {NAV.map(({ key, label, icon: Icon }) => {
          const selected = key === active
          return (
            <button
              key={key}
              type="button"
              aria-current={selected ? "page" : undefined}
              onClick={() => setActive(key)}
              className={cn(
                "focus-ring flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors",
                selected
                  ? "bg-panel-2 text-foreground"
                  : "text-muted-foreground hover:bg-panel/70 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </nav>

      <button
        type="button"
        className="focus-ring flex items-center justify-between rounded-md px-1 py-0.5 text-left"
      >
        <span className="text-[11px] font-medium uppercase tracking-wider text-faint-foreground">
          Favorites
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-faint-foreground" aria-hidden="true" />
      </button>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-medium uppercase tracking-wider text-faint-foreground">
            Recent Chats
          </span>
          <ChevronRight className="h-3.5 w-3.5 text-faint-foreground" aria-hidden="true" />
        </div>
        {chats.length === 0 ? (
          <div className="rounded-md border border-dashed border-border px-3 py-5 text-center text-[12px] leading-relaxed text-faint-foreground">
            No chats have been created yet.
          </div>
        ) : (
          <ul className="flex flex-col gap-0.5">
            {chats.map((chat) => (
              <li key={chat.id}>
                <button
                  type="button"
                  className="focus-ring flex w-full items-center gap-2.5 truncate rounded-md px-2.5 py-1.5 text-left text-[13px] text-muted-foreground transition-colors hover:bg-panel-2 hover:text-foreground"
                >
                  <MessageSquare
                    className="h-3.5 w-3.5 shrink-0 text-faint-foreground"
                    aria-hidden="true"
                  />
                  <span className="truncate">{chat.title}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-auto rounded-lg border border-border bg-panel p-3">
        <p
          className="font-mono text-[15px] font-bold leading-none tracking-[0.15em] text-foreground"
          style={{ textShadow: "1px 1px 0 #10233f" }}
        >
          CX 2.0
        </p>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">
          Introducing Design Systems 2.0
        </p>
      </div>

      <div className="flex items-center gap-2.5 rounded-md border border-border bg-panel px-2.5 py-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-panel-2 text-[11px] font-semibold text-foreground">
          C0
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] font-medium text-foreground">codex-v0</p>
          <p className="truncate text-[11px] text-faint-foreground">name@work-email.com</p>
        </div>
        <span className="shrink-0 rounded-full border border-border bg-panel-2 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
          $10
        </span>
      </div>
    </div>
  )
}

function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="focus-ring flex h-8 w-8 items-center justify-center rounded-md border border-border bg-panel-2 text-muted-foreground transition-colors hover:border-border-strong hover:bg-elevated hover:text-foreground active:bg-panel"
    >
      {children}
    </button>
  )
}

function Composer({
  value,
  onChange,
  onSubmit,
  model,
  onModelChange,
  project,
  onProjectChange,
}: {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  model: ModelOption
  onModelChange: (model: ModelOption) => void
  project: ProjectOption
  onProjectChange: (project: ProjectOption) => void
}) {
  const [focused, setFocused] = useState(false)

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.nativeEvent.isComposing) return
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      onSubmit()
    }
  }

  return (
    <div
      className={cn(
        "w-full max-w-[760px] rounded-xl border bg-panel transition-colors",
        focused ? "border-border-strong" : "border-border",
      )}
    >
      <label htmlFor="composer" className="sr-only">
        Ask CODEX-v0 to build something
      </label>
      <textarea
        id="composer"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        rows={2}
        placeholder="Ask CODEX-v0 to build..."
        className="w-full resize-none bg-transparent px-4 pt-4 text-[15px] leading-relaxed text-foreground outline-none placeholder:text-faint-foreground"
      />

      <div className="flex items-center gap-2 px-3 pb-3 pt-1">
        <IconButton label="Add attachment">
          <Plus className="h-4 w-4" aria-hidden="true" />
        </IconButton>

        <Menu
          trigger={({ toggle }) => (
            <button
              type="button"
              onClick={toggle}
              className="focus-ring flex items-center gap-1.5 rounded-md border border-border bg-panel-2 px-2.5 py-1.5 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-elevated"
            >
              <Sparkles className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              {model}
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            </button>
          )}
        >
          {MODELS.map((option) => (
            <MenuItem key={option} selected={option === model} onSelect={() => onModelChange(option)}>
              {option}
            </MenuItem>
          ))}
        </Menu>

        <div className="ml-auto flex items-center gap-2">
          <Menu
            align="end"
            trigger={({ toggle }) => (
              <button
                type="button"
                onClick={toggle}
                className="focus-ring flex items-center gap-1.5 rounded-md border border-border bg-panel-2 px-2.5 py-1.5 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-elevated"
              >
                {project}
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              </button>
            )}
          >
            {PROJECTS.map((option) => (
              <MenuItem
                key={option}
                selected={option === project}
                onSelect={() => onProjectChange(option)}
              >
                {option}
              </MenuItem>
            ))}
          </Menu>

          <IconButton label="Use voice input">
            <Mic className="h-4 w-4" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
    </div>
  )
}

export function Dashboard() {
  const [chats, setChats] = useState<ChatEntry[]>([])
  const [search, setSearch] = useState("")
  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState<ModelOption>("CODEX Max")
  const [project, setProject] = useState<ProjectOption>("Personal")
  const [drawerOpen, setDrawerOpen] = useState(false)

  const filteredChats = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return chats
    return chats.filter((chat) => chat.title.toLowerCase().includes(q))
  }, [chats, search])

  function createChat() {
    const title = prompt.trim() || "Untitled chat"
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`

    setChats((previous) => [{ id, title, createdAt: Date.now() }, ...previous])
    setPrompt("")
  }

  const sidebarContent = (
    <Sidebar
      chats={filteredChats}
      search={search}
      onSearchChange={setSearch}
      onNewChat={createChat}
    />
  )

  return (
    <div className="flex min-h-dvh bg-background">
      <aside className="hidden w-[300px] shrink-0 border-r border-border lg:block">
        <div className="sticky top-0 h-dvh">{sidebarContent}</div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border px-4 py-3 lg:hidden">
          <LogoMark />
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-border bg-panel text-foreground transition-colors hover:border-border-strong hover:bg-panel-2"
          >
            <MenuIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <div className="absolute inset-y-0 left-0 flex w-[85%] max-w-[320px] flex-col border-r border-border bg-background">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <LogoMark />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="focus-ring flex h-9 w-9 items-center justify-center rounded-md border border-border bg-panel text-foreground transition-colors hover:border-border-strong hover:bg-panel-2"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto">{sidebarContent}</div>
            </div>
          </div>
        )}

        <main className="flex flex-1 flex-col items-center justify-center px-5 py-16">
          <h1 className="text-balance text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What do you want to create?
          </h1>

          <div className="mt-8 flex w-full justify-center">
            <Composer
              value={prompt}
              onChange={setPrompt}
              onSubmit={createChat}
              model={model}
              onModelChange={setModel}
              project={project}
              onProjectChange={setProject}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
