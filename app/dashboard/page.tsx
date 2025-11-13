"use client"

import { OverviewCards } from "@/components/dashboard/overview-cards"
import { TransactionsTable } from "@/components/dashboard/transactions-table"
import { ChartOverview } from "@/components/dashboard/chart-overview"

export default function DashboardHome() {
  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 -z-10 h-screen w-screen bg-gradient-to-br from-violet-950 via-purple-900 to-violet-900 animate-gradient" />

      {/* Gradient overlay for better text readability */}
      <div className="fixed inset-0 -z-9 bg-gradient-to-br from-violet-900/40 via-purple-900/30 to-violet-900/40" />

      <div className="relative z-0 space-y-8 p-8">
        {/* Page Header */}
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-300 to-purple-200 bg-clip-text text-transparent">
            Welcome back!
          </h1>
          <p className="text-violet-200/70 mt-2 text-lg">Here's your financial overview</p>
        </div>

        {/* Overview Cards */}
        <OverviewCards />

        {/* Charts Section */}
        <ChartOverview />

        {/* Recent Transactions */}
        <TransactionsTable />
      </div>
    </div>
  )
}
