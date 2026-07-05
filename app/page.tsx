"use client"

import { useCallback, useState } from "react"
import { AuthFlow } from "@/components/auth-flow"
import { Dashboard } from "@/components/dashboard"
import type { Screen } from "@/lib/types"

export default function Page() {
  const [screen, setScreen] = useState<Screen>("email")
  const [email, setEmail] = useState("")

  const goDashboard = useCallback(() => setScreen("dashboard"), [])
  const skipToLoading = useCallback(() => setScreen("loading"), [])

  if (screen === "dashboard") {
    return <Dashboard />
  }

  return (
    <AuthFlow
      screen={screen}
      email={email}
      onEmailContinue={(value) => {
        setEmail(value)
        setScreen("otp")
      }}
      onSkipAuth={skipToLoading}
      onLoadingDone={goDashboard}
      onUseDifferentEmail={() => setScreen("email")}
      onSignIn={skipToLoading}
    />
  )
}
