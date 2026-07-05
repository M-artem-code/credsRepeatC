"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { Gift, Loader2 } from "lucide-react"
import { LogoBadge, LogoMark } from "@/components/logo-mark"
import type { Screen } from "@/lib/types"

function AuthShell({ children, onSignIn }: { children: ReactNode; onSignIn: () => void }) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between px-5 py-5 sm:px-8">
        <LogoMark />
        <button
          type="button"
          onClick={onSignIn}
          className="focus-ring rounded-md border border-border bg-transparent px-3.5 py-1.5 text-[13px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-panel active:bg-panel-2"
        >
          Sign In
        </button>
      </header>

      <main className="flex flex-1 flex-col items-center px-5 pt-[6vh] sm:pt-[10vh]">
        <div className="flex w-full max-w-[340px] flex-col items-center">{children}</div>
      </main>

      <footer className="px-5 pb-6 pt-10 text-center">
        <p className="text-[11px] leading-relaxed text-faint-foreground">
          By continuing you agree to our{" "}
          <a
            href="#"
            className="focus-ring rounded-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="focus-ring rounded-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            Privacy Policy
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

function AuthHeading({ children }: { children: ReactNode }) {
  return (
    <h1 className="mt-6 text-balance text-center text-[22px] font-semibold tracking-tight text-foreground">
      {children}
    </h1>
  )
}

function SignInFooterLink({ onSignIn }: { onSignIn: () => void }) {
  return (
    <p className="mt-8 text-center text-[13px] text-muted-foreground">
      Already have an account?{" "}
      <button
        type="button"
        onClick={onSignIn}
        className="focus-ring rounded-sm font-medium text-accent underline-offset-2 hover:underline"
      >
        Sign In
      </button>
    </p>
  )
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 8v4h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function GithubGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.93-2.35 4.8-4.58 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.2 1.8-3.3 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.8-3.6 2.2-1.5 2.7-.4 6.6 1.1 8.8.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7 1.3 0 1.6.7 2.8.7 1.2 0 1.9-1.1 2.6-2.1.8-1.2 1.2-2.3 1.2-2.4-.1 0-2.2-.9-2.2-3.4Zm-2.2-6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
    </svg>
  )
}

function SocialButton({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode
  label: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="focus-ring flex w-full items-center justify-center gap-2.5 rounded-md border border-border bg-panel px-3 py-2.5 text-[13.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-panel-2 active:bg-elevated"
    >
      <span className="flex h-4 w-4 items-center justify-center text-muted-foreground">{icon}</span>
      {label}
    </button>
  )
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function EmailStep({
  email,
  onContinue,
  onSkipAuth,
  onSignIn,
}: {
  email: string
  onContinue: (email: string) => void
  onSkipAuth: () => void
  onSignIn: () => void
}) {
  const inputId = useId()
  const errorId = useId()
  const [value, setValue] = useState(email)
  const [error, setError] = useState<string | null>(null)
  const [showMore, setShowMore] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!EMAIL_RE.test(trimmed)) {
      setError("Enter a valid email address.")
      return
    }
    setError(null)
    onContinue(trimmed)
  }

  return (
    <>
      <LogoBadge />
      <AuthHeading>Sign up for CODEX-v0</AuthHeading>

      <form onSubmit={handleSubmit} className="mt-7 flex w-full flex-col items-center" noValidate>
        <div className="w-full max-w-[320px]">
          <label htmlFor={inputId} className="sr-only">
            Work email
          </label>
          <input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="name@work-email.com"
            value={value}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError(null)
            }}
            className="focus-ring w-full rounded-md border border-border bg-panel px-3 py-2.5 text-[14px] text-foreground placeholder:text-faint-foreground transition-colors hover:border-border-strong focus-visible:border-accent"
          />
          {error && (
            <p id={errorId} role="alert" className="mt-1.5 text-[12px] text-destructive">
              {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="focus-ring mt-3 w-full max-w-[320px] rounded-md bg-primary px-3 py-2.5 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:bg-primary/80"
        >
          Continue with Email
        </button>
      </form>

      <button
        type="button"
        onClick={onSkipAuth}
        className="focus-ring mt-3 flex w-full max-w-[320px] items-center gap-2 rounded-md border border-accent/30 bg-accent-muted px-3 py-2 text-left text-[12.5px] text-accent transition-colors hover:border-accent/50 hover:bg-accent-muted/80"
      >
        <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{"Get $5 for joining with a friend's link"}</span>
      </button>

      <div className="mt-5 flex w-full max-w-[320px] items-center gap-3">
        <span className="h-px flex-1 bg-border" />
        <span className="text-[11px] uppercase tracking-wider text-faint-foreground">or</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <div className="mt-5 flex w-full max-w-[320px] flex-col gap-2">
        <SocialButton icon={<GoogleGlyph />} label="Continue with Google" onClick={onSkipAuth} />
        <SocialButton icon={<GithubGlyph />} label="Continue with GitHub" onClick={onSkipAuth} />
        <SocialButton icon={<AppleGlyph />} label="Continue with Apple" onClick={onSkipAuth} />

        {showMore && (
          <SocialButton
            icon={<span className="text-[13px] font-semibold leading-none">@</span>}
            label="Continue with SSO"
            onClick={onSkipAuth}
          />
        )}
      </div>

      {!showMore && (
        <button
          type="button"
          onClick={() => setShowMore(true)}
          className="focus-ring mt-3 rounded-sm text-[13px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
        >
          Show other options
        </button>
      )}

      <SignInFooterLink onSignIn={onSignIn} />
    </>
  )
}

const OTP_LENGTH = 6

function OtpStep({
  email,
  onComplete,
  onUseDifferentEmail,
  onSignIn,
}: {
  email: string
  onComplete: (code: string) => void
  onUseDifferentEmail: () => void
  onSignIn: () => void
}) {
  const [digits, setDigits] = useState<string[]>(() => Array(OTP_LENGTH).fill(""))
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  function focusBox(index: number) {
    const el = inputsRef.current[index]
    if (el) {
      el.focus()
      el.select()
    }
  }

  function commitIfComplete(next: string[]) {
    if (next.every((d) => d !== "")) {
      onComplete(next.join(""))
    }
  }

  function handleChange(index: number, raw: string) {
    const char = raw.replace(/\D/g, "").slice(-1)
    if (!char && raw !== "") return
    const next = [...digits]
    next[index] = char
    setDigits(next)
    if (char && index < OTP_LENGTH - 1) focusBox(index + 1)
    commitIfComplete(next)
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      e.preventDefault()
      const next = [...digits]
      if (next[index]) {
        next[index] = ""
        setDigits(next)
      } else if (index > 0) {
        next[index - 1] = ""
        setDigits(next)
        focusBox(index - 1)
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault()
      focusBox(index - 1)
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      e.preventDefault()
      focusBox(index + 1)
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH)
    if (!pasted) return
    const next = Array(OTP_LENGTH).fill("")
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i]
    setDigits(next)
    const nextEmpty = pasted.length < OTP_LENGTH ? pasted.length : OTP_LENGTH - 1
    focusBox(nextEmpty)
    commitIfComplete(next)
  }

  return (
    <>
      <LogoBadge />
      <AuthHeading>Sign up for CODEX-v0</AuthHeading>

      <p className="mt-3 max-w-[300px] text-balance text-center text-[13px] leading-relaxed text-muted-foreground">
        {"If you're new to CODEX-v0, we sent a code to "}
        <span className="font-medium text-foreground">{email || "your email"}</span>.
      </p>

      <div
        className="mt-7 flex items-center justify-center gap-2"
        role="group"
        aria-label="Enter the 6-digit verification code"
      >
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={(el) => {
              inputsRef.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${i + 1}`}
            maxLength={1}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.currentTarget.select()}
            className="focus-ring h-12 w-11 rounded-md border border-border bg-panel text-center text-[18px] font-medium text-foreground transition-colors hover:border-border-strong focus-visible:border-accent"
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onUseDifferentEmail}
        className="focus-ring mt-6 rounded-sm text-[13px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
      >
        Use a Different Email
      </button>

      <SignInFooterLink onSignIn={onSignIn} />
    </>
  )
}

function LoadingStep({ onDone, onSignIn }: { onDone: () => void; onSignIn: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 1600)
    return () => window.clearTimeout(timer)
  }, [onDone])

  return (
    <>
      <LogoBadge />
      <AuthHeading>Sign up for CODEX-v0</AuthHeading>

      <Loader2 className="mt-6 h-5 w-5 animate-spin text-muted-foreground" aria-hidden="true" />

      <p
        className="mt-4 text-center text-[13px] text-muted-foreground"
        role="status"
        aria-live="polite"
      >
        Redirecting to authorized application...
      </p>

      <SignInFooterLink onSignIn={onSignIn} />
    </>
  )
}

type AuthFlowProps = {
  screen: Exclude<Screen, "dashboard">
  email: string
  onEmailContinue: (email: string) => void
  onSkipAuth: () => void
  onLoadingDone: () => void
  onUseDifferentEmail: () => void
  onSignIn: () => void
}

export function AuthFlow({
  screen,
  email,
  onEmailContinue,
  onSkipAuth,
  onLoadingDone,
  onUseDifferentEmail,
  onSignIn,
}: AuthFlowProps) {
  return (
    <AuthShell onSignIn={onSignIn}>
      {screen === "email" && (
        <EmailStep
          email={email}
          onContinue={onEmailContinue}
          onSkipAuth={onSkipAuth}
          onSignIn={onSignIn}
        />
      )}

      {screen === "otp" && (
        <OtpStep
          email={email}
          onComplete={onSkipAuth}
          onUseDifferentEmail={onUseDifferentEmail}
          onSignIn={onSignIn}
        />
      )}

      {screen === "loading" && <LoadingStep onDone={onLoadingDone} onSignIn={onSignIn} />}
    </AuthShell>
  )
}
