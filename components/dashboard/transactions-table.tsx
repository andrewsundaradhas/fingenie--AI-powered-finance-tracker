"use client"

import { Card } from "@/components/ui/card"

export function TransactionsTable() {
  const transactions = [
    {
      id: 1,
      description: "Starbucks Coffee",
      category: "Food & Dining",
      date: "Nov 12, 2024",
      amount: "-$5.40",
      type: "expense",
      status: "completed",
      icon: "☕",
    },
    {
      id: 2,
      description: "Salary Deposit",
      category: "Income",
      date: "Nov 11, 2024",
      amount: "+$4,225.00",
      type: "income",
      status: "completed",
      icon: "💳",
    },
    {
      id: 3,
      description: "Netflix Subscription",
      category: "Entertainment",
      date: "Nov 10, 2024",
      amount: "-$15.99",
      type: "expense",
      status: "completed",
      icon: "🎬",
    },
    {
      id: 4,
      description: "Freelance Project",
      category: "Income",
      date: "Nov 9, 2024",
      amount: "+$1,200.00",
      type: "income",
      status: "completed",
      icon: "💰",
    },
    {
      id: 5,
      description: "Gym Membership",
      category: "Health",
      date: "Nov 8, 2024",
      amount: "-$49.99",
      type: "expense",
      status: "completed",
      icon: "💪",
    },
  ]

  return (
    <Card className="p-6 border-border/50 bg-card/40 backdrop-blur-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground">Recent Transactions</h2>
        <p className="text-muted-foreground text-sm mt-1">Your latest financial activities</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/50">
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Description
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Category
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Date
              </th>
              <th className="text-right py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Amount
              </th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg opacity-60">{tx.icon}</span>
                    <span className="font-medium text-foreground">{tx.description}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-sm text-muted-foreground">{tx.category}</td>
                <td className="py-4 px-4 text-sm text-muted-foreground">{tx.date}</td>
                <td
                  className={`py-4 px-4 text-right font-bold text-base ${
                    tx.type === "income" ? "text-emerald-400" : "text-foreground"
                  }`}
                >
                  {tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
