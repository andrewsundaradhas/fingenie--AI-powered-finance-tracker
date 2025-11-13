"use client"

import { Card } from "@/components/ui/card"

export function OverviewCards() {
  const cards = [
    {
      title: "Total Balance",
      value: "$48,542.80",
      change: "+12.5%",
      trend: "up",
      icon: "💵",
      subtext: "All accounts combined",
      color: "from-violet-500 to-violet-600",
    },
    {
      title: "Monthly Income",
      value: "$8,450.00",
      change: "+5.2%",
      trend: "up",
      icon: "📈",
      subtext: "Primary + Secondary",
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Monthly Expenses",
      value: "$3,280.50",
      change: "-2.1%",
      trend: "down",
      icon: "📊",
      subtext: "Down from last month",
      color: "from-amber-500 to-amber-600",
    },
    {
      title: "Savings Rate",
      value: "61.2%",
      change: "+8.3%",
      trend: "up",
      icon: "🎯",
      subtext: "AI Recommended: 55%",
      color: "from-emerald-500 to-emerald-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, idx) => (
        <Card
          key={idx}
          className="relative overflow-hidden group hover:shadow-lg hover:shadow-primary/20 transition-all border-border/50 bg-card/40 backdrop-blur-sm hover:bg-card/60"
        >
          <div
            className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-10 transition-opacity blur-2xl`}
          />

          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">{card.title}</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">{card.value}</h3>
              </div>
              <span className="text-3xl opacity-80 group-hover:opacity-100 transition-opacity">{card.icon}</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span
                  className={`font-semibold text-sm ${card.trend === "up" ? "text-emerald-400" : "text-amber-400"}`}
                >
                  {card.change}
                </span>
                <span className="text-muted-foreground text-xs">from last month</span>
              </div>
              <p className="text-muted-foreground text-xs">{card.subtext}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
