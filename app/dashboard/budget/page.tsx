"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BudgetProgress, type Budget } from "@/components/dashboard/budget-progress"
import { AddBudgetDialog } from "@/components/dashboard/add-budget-dialog"

export default function BudgetPage() {
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [isLoading, setIsLoading] = useState(true)
  
  // Calculate summary values
  const totalBudget = budgets.reduce((sum, budget) => sum + budget.limit, 0)
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0)
  const remainingBudget = totalBudget - totalSpent
  const percentageSpent = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  // Fetch budgets on component mount
  useEffect(() => {
    const fetchBudgets = async () => {
      try {
        const response = await fetch('/api/budgets')
        if (!response.ok) {
          throw new Error('Failed to fetch budgets')
        }
        const data = await response.json()
        
        // If no budgets exist, initialize with some default data
        if (data.length === 0) {
          const defaultBudgets = [
            {
              id: 1,
              category: "Food & Dining",
              limit: 500,
              spent: 324,
              icon: "🍔",
              color: "from-orange-500 to-orange-600",
            },
            {
              id: 2,
              category: "Transportation",
              limit: 300,
              spent: 187,
              icon: "🚗",
              color: "from-blue-500 to-blue-600",
            },
            {
              id: 3,
              category: "Entertainment",
              limit: 200,
              spent: 156,
              icon: "🎬",
              color: "from-purple-500 to-purple-600",
            },
            {
              id: 4,
              category: "Utilities",
              limit: 150,
              spent: 142,
              icon: "💡",
              color: "from-yellow-500 to-yellow-600",
            },
            {
              id: 5,
              category: "Shopping",
              limit: 400,
              spent: 389,
              icon: "🛍️",
              color: "from-pink-500 to-pink-600",
            },
            {
              id: 6,
              category: "Health & Fitness",
              limit: 200,
              spent: 89,
              icon: "💪",
              color: "from-green-500 to-green-600",
            },
          ]
          
          // Save default budgets
          await Promise.all(
            defaultBudgets.map(budget => 
              fetch('/api/budgets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(budget)
              })
            )
          )
          
          setBudgets(defaultBudgets)
        } else {
          setBudgets(data)
        }
      } catch (error) {
        console.error('Error fetching budgets:', error)
      } finally {
        setIsLoading(false)
      }
    }
    
    fetchBudgets()
  }, [])
  
  // Handle new budget addition
  const handleBudgetAdded = (newBudget: Omit<Budget, 'id'>) => {
    // Generate a temporary ID for the new budget
    const tempId = Math.floor(Math.random() * 10000);
    setBudgets(prevBudgets => [...prevBudgets, { ...newBudget, id: tempId }])
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Budget Management</h1>
          <p className="text-muted-foreground mt-2">Track and manage your spending categories</p>
        </div>
        <AddBudgetDialog onBudgetAdded={handleBudgetAdded} />
      </div>

      {/* Budget Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <p className="text-muted-foreground text-sm font-medium">Total Budget</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">
            ${totalBudget.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          <p className="text-green-600 dark:text-green-400 text-sm mt-2">All categories combined</p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm font-medium">Total Spent</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">
            ${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            {percentageSpent.toFixed(1)}% of total budget
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-muted-foreground text-sm font-medium">Remaining</p>
          <h3 className="text-3xl font-bold text-foreground mt-2">
            ${remainingBudget.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
          <p className="text-green-600 dark:text-green-400 text-sm mt-2">
            {totalBudget > 0 ? ((remainingBudget / totalBudget) * 100).toFixed(1) : '0'}% available
          </p>
        </Card>
      </div>

      {/* Budget Categories */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Budget Categories</h2>
          <p className="text-sm text-muted-foreground">
            {budgets.length} {budgets.length === 1 ? 'category' : 'categories'}
          </p>
        </div>
        
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="p-6">
                <div className="animate-pulse space-y-4">
                  <div className="h-6 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                  <div className="h-3 bg-muted rounded w-full mt-4"></div>
                </div>
              </Card>
            ))}
          </div>
        ) : budgets.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {budgets.map((budget) => (
              <BudgetProgress key={budget.id} budget={budget} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="text-4xl">📊</div>
              <h3 className="text-lg font-medium">No budget categories yet</h3>
              <p className="text-muted-foreground text-sm max-w-md">
                Create your first budget category to start tracking your expenses and managing your finances more effectively.
              </p>
              <AddBudgetDialog onBudgetAdded={handleBudgetAdded}>
                <Button className="mt-4">+ Create Budget Category</Button>
              </AddBudgetDialog>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
