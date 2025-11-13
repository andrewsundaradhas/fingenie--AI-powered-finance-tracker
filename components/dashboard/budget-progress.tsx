"use client"

import { Card } from "@/components/ui/card"

export interface Budget {
  id: number
  category: string
  limit: number
  spent: number
  icon: string
  color: string
}

interface BudgetProgressProps {
  budget: Budget
}

export function BudgetProgress({ budget }: BudgetProgressProps) {
  const percentage = (budget.spent / budget.limit) * 100
  const remaining = budget.limit - budget.spent
  const status = percentage > 90 ? "warning" : percentage > 75 ? "caution" : "good"

  const getStatusColor = () => {
    if (status === "warning") return "bg-red-500"
    if (status === "caution") return "bg-yellow-500"
    return "bg-green-500"
  }

  return (
    <Card className="p-6 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{budget.icon}</span>
          <div>
            <h3 className="font-semibold text-foreground">{budget.category}</h3>
            <p className="text-sm text-muted-foreground">
              ${budget.spent.toLocaleString()} / ${budget.limit.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-foreground">{percentage.toFixed(0)}%</p>
          <p className="text-xs text-muted-foreground">${remaining.toLocaleString()} left</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${getStatusColor()}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      {/* Status Message */}
      <div className="mt-4 pt-4 border-t border-border">
        {status === "warning" && (
          <p className="text-xs text-red-600 dark:text-red-400 font-medium">
            ⚠️ You've exceeded 90% of this budget! Consider reducing expenses.
          </p>
        )}
        {status === "caution" && (
          <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium">
            ⚠️ Getting close to budget limit. Watch your spending!
          </p>
        )}
        {status === "good" && (
          <p className="text-xs text-green-600 dark:text-green-400 font-medium">
            ✓ On track! You're doing great with this category.
          </p>
        )}
      </div>
    </Card>
  )
}
