"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function LoginPage() {
  const router = useRouter()
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      router.push("/dashboard")
    }, 800)
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-950 via-purple-900 to-violet-900 animate-gradient" />

      {/* Animated orbs for premium feel */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />

      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-[#5A189A]/30 to-black/50" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md">
          <div className="bg-white/8 backdrop-blur-2xl rounded-2xl p-8 border border-white/15 shadow-2xl bg-gradient-to-br from-white/12 to-white/5">
            {/* Logo and Title */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#7851A9] to-[#3A0CA3] mb-4 shadow-lg">
                <span className="text-2xl font-bold text-white">₹</span>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">FinGenie</h1>
              <p className="text-white/60 text-sm font-medium">AI-Powered Finance Tracker</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-2 uppercase tracking-wide">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/8 border border-white/20 text-white placeholder:text-white/40 rounded-lg focus:border-[#7851A9] focus:bg-white/12 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-2 uppercase tracking-wide">
                  Password
                </label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/8 border border-white/20 text-white placeholder:text-white/40 rounded-lg focus:border-[#7851A9] focus:bg-white/12 transition-all"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#7851A9] to-[#5A189A] hover:from-[#6B4599] hover:to-[#4F148A] text-white font-semibold rounded-lg h-11 transition-all shadow-lg hover:shadow-xl"
              >
                {isLoading ? "Signing in..." : isSignUp ? "Create Account" : "Sign In"}
              </Button>
            </form>

            {/* Toggle */}
            <div className="text-center mb-6">
              <p className="text-white/60 text-sm">
                {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-[#FFD700] hover:text-[#FFF59D] font-semibold transition-colors"
                >
                  {isSignUp ? "Sign In" : "Sign Up"}
                </button>
              </p>
            </div>

            {/* Demo note */}
            <div className="pt-6 border-t border-white/10">
              <p className="text-center text-xs text-white/40">Use any email and password to continue</p>
            </div>
          </div>

          {/* Trust indicators */}
          <div className="mt-6 flex items-center justify-center gap-6 text-white/50 text-xs">
            <div className="flex items-center gap-1">
              <span>🔒</span>
              <span>Bank-grade Security</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
