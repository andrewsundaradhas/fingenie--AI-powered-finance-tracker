"use client"

import { Card } from "@/components/ui/card"
import {
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export function ChartOverview() {
  const chartData = [
    { month: "Jan", income: 4000, expenses: 2400, savings: 1600 },
    { month: "Feb", income: 4500, expenses: 2210, savings: 2290 },
    { month: "Mar", income: 4800, expenses: 2290, savings: 2510 },
    { month: "Apr", income: 5200, expenses: 2000, savings: 3200 },
    { month: "May", income: 5500, expenses: 2181, savings: 3319 },
    { month: "Jun", income: 6000, expenses: 2500, savings: 3500 },
  ]

  const categoryData = [
    { name: "Food", value: 2400, percentage: 35 },
    { name: "Transport", value: 1210, percentage: 18 },
    { name: "Entertainment", value: 800, percentage: 12 },
    { name: "Utilities", value: 600, percentage: 9 },
    { name: "Other", value: 970, percentage: 14 },
  ]

  const COLORS = ["#a855f7", "#9333ea", "#7851A9", "#5A189A", "#3A0CA3"]

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card/95 backdrop-blur border border-primary/40 rounded-lg p-3 shadow-lg">
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm font-medium">
              {entry.name}: ${entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm hover:border-primary/40 transition-all">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-foreground">Income vs Expenses</h3>
          <p className="text-muted-foreground text-sm mt-1">6-month financial overview</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" stopOpacity={0.8} />
                <stop offset="50%" stopColor="#7851A9" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#5A189A" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                <stop offset="50%" stopColor="#0891b2" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#164e63" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.2} />
            <XAxis stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="income"
              stroke="#a855f7"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorIncome)"
            />
            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#06b6d4"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorExpenses)"
            />
            <Line type="monotone" dataKey="savings" stroke="#3A0CA3" strokeWidth={2} dot={{ fill: "#3A0CA3", r: 5 }} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm hover:border-primary/40 transition-all">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-foreground">Spending Distribution</h3>
          <p className="text-muted-foreground text-sm mt-1">Budget breakdown by category</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name = '', percent = 0 }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      <Card className="col-span-1 lg:col-span-2 p-6 border-primary/30 bg-gradient-to-r from-violet-900/30 to-blue-900/30 backdrop-blur-sm">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
            <span className="text-lg">✨</span>
          </div>
          <div>
            <h3 className="font-bold text-foreground mb-2">AI-Powered Insights</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your spending has decreased by 8% this month. Based on your patterns, we recommend allocating more to
              entertainment. Your savings rate is excellent at 61.2% - keep up the great work!
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
