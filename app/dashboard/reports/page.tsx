"use client"

import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import { useState, useRef } from "react"
import { Upload, type File, X, FileText, ImageIcon } from "lucide-react"
import dynamic from 'next/dynamic'

// Dynamically import the ImageAnalysis component with no SSR
const ImageAnalysis = dynamic(
  () => import('@/app/components/ImageAnalysis'),
  { ssr: false }
)

export default function ReportsPage() {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const monthlyData = [
    { month: "Jan", income: 4000, expenses: 2400 },
    { month: "Feb", income: 4500, expenses: 2210 },
    { month: "Mar", income: 4800, expenses: 2290 },
    { month: "Apr", income: 5200, expenses: 2000 },
    { month: "May", income: 5500, expenses: 2181 },
    { month: "Jun", income: 6000, expenses: 2500 },
  ]

  const categoryData = [
    { name: "Food & Dining", value: 1200, color: "#a855f7" },
    { name: "Transportation", value: 800, color: "#7851A9" },
    { name: "Entertainment", value: 600, color: "#5A189A" },
    { name: "Utilities", value: 450, color: "#3A0CA3" },
    { name: "Shopping", value: 900, color: "#06b6d4" },
  ]

  const netWorthData = [
    { month: "Jan", netWorth: 45000 },
    { month: "Feb", netWorth: 47200 },
    { month: "Mar", netWorth: 49500 },
    { month: "Apr", netWorth: 52800 },
    { month: "May", netWorth: 55200 },
    { month: "Jun", netWorth: 58400 },
  ]

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      const file = files[0]
      const validTypes = ["application/pdf", "image/png", "image/jpeg", "image/jpg", "image/gif", "image/webp"]
      
      if (validTypes.includes(file.type)) {
        setUploadedFiles((prev) => [...prev, file])
        setSelectedFile(file)
      } else {
        alert('Please upload a valid file type (PDF, PNG, JPG, GIF, or WEBP)')
      }
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Financial Reports</h1>
          <p className="text-muted-foreground mt-2">Deep insights into your finances with AI-powered analysis</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">Export Report</Button>
      </div>

      <Card className="p-6 border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">Upload Financial Documents</h3>
            <p className="text-muted-foreground text-sm">
              Upload bank statements, receipts, or financial reports (PDF or Images)
            </p>
          </div>

          <div
            onClick={triggerFileInput}
            className="border-2 border-dashed border-primary/40 rounded-lg p-8 hover:border-primary/60 transition-colors cursor-pointer bg-card/30"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <p className="text-foreground font-medium">Click to upload or drag and drop</p>
                <p className="text-muted-foreground text-sm">PDF, PNG, JPG or GIF (max 10MB)</p>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.gif,.webp"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">Uploaded Files ({uploadedFiles.length})</p>
              <div className="space-y-2">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border/50 hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedFile(file)}
                  >
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                      {file.type === "application/pdf" ? (
                        <FileText className="w-4 h-4 text-white" />
                      ) : (
                        <ImageIcon className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        removeFile(index)
                        if (selectedFile === file) {
                          setSelectedFile(null)
                        }
                      }}
                      className="p-1 hover:bg-destructive/20 rounded transition-colors"
                    >
                      <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                ))}
              </div>
              
              {/* Display the selected file for analysis */}
              {selectedFile && (
                <div className="mt-6">
                  <ImageAnalysis 
                    file={selectedFile} 
                    onClose={() => setSelectedFile(null)} 
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
          <p className="text-muted-foreground text-sm font-medium">6-Month Average Income</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">$5,000</h3>
          <p className="text-green-400 text-sm mt-2">+12.5% YoY</p>
        </Card>
        <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
          <p className="text-muted-foreground text-sm font-medium">6-Month Average Expenses</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">$2,280</h3>
          <p className="text-red-400 text-sm mt-2">+5.2% YoY</p>
        </Card>
        <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
          <p className="text-muted-foreground text-sm font-medium">6-Month Average Savings</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">$2,720</h3>
          <p className="text-green-400 text-sm mt-2">+18.3% YoY</p>
        </Card>
        <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
          <p className="text-muted-foreground text-sm font-medium">Current Net Worth</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">$58.4K</h3>
          <p className="text-green-400 text-sm mt-2">+29.8% 6M Growth</p>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
          <h3 className="text-lg font-bold text-foreground mb-6">Income vs Expenses Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.2} />
              <XAxis stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: `1px solid var(--color-primary)`,
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="income" stroke="#a855f7" strokeWidth={2} fill="url(#incomeGrad)" />
              <Area type="monotone" dataKey="expenses" stroke="#06b6d4" strokeWidth={2} fill="url(#expenseGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
          <h3 className="text-lg font-bold text-foreground mb-6">Expense Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: `1px solid var(--color-primary)`,
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-6 space-y-2">
            {categoryData.map((cat, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                <span className="text-sm text-muted-foreground">{cat.name}</span>
                <span className="ml-auto text-sm font-medium text-foreground">${cat.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 border-primary/20 bg-card/60 backdrop-blur-sm">
        <h3 className="text-lg font-bold text-foreground mb-6">Net Worth Growth</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={netWorthData}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#7851A9" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.2} />
            <XAxis stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: `1px solid var(--color-primary)`,
                borderRadius: "8px",
              }}
              formatter={(value) => `$${value.toLocaleString()}`}
            />
            <Bar dataKey="netWorth" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Insights Section */}
      <Card className="p-6 bg-gradient-to-br from-primary/15 to-accent/15 border-primary/30 backdrop-blur-sm">
        <h3 className="text-lg font-bold text-foreground mb-4">Key AI Insights</h3>
        <div className="space-y-3">
          <p className="text-sm text-foreground">
            ✨ Your savings rate has improved by 18.3% compared to last year. Keep it up!
          </p>
          <p className="text-sm text-foreground">
            ✨ Food & Dining is your top expense category at $1,200. Consider meal planning to reduce costs.
          </p>
          <p className="text-sm text-foreground">
            ✨ Your income has grown steadily from $4,000 in January to $6,000 in June. Congratulations!
          </p>
          <p className="text-sm text-foreground">
            ✨ Net worth is on track to reach $75K by year-end if current trends continue.
          </p>
        </div>
      </Card>
    </div>
  )
}
