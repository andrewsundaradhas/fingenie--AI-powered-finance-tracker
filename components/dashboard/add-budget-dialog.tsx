"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { type Budget } from "./budget-progress"

const categoryIcons = [
  { emoji: "🍔", name: "Food" },
  { emoji: "🚗", name: "Transport" },
  { emoji: "🏠", name: "Housing" },
  { emoji: "👕", name: "Shopping" },
  { emoji: "💊", name: "Health" },
  { emoji: "🎮", name: "Entertainment" },
  { emoji: "✈️", name: "Travel" },
  { emoji: "🎓", name: "Education" },
]

interface AddBudgetDialogProps {
  onBudgetAdded: (newBudget: Omit<Budget, 'id'>) => void;
  children?: React.ReactNode;
}

export function AddBudgetDialog({ onBudgetAdded, children }: AddBudgetDialogProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    category: "",
    limit: "",
    icon: "💰",
    color: "from-gray-500 to-gray-600"
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/budgets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          limit: parseFloat(formData.limit),
          spent: 0
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to add budget")
      }

      const newBudget = await response.json()
      onBudgetAdded(newBudget)
      toast.success("Budget category added successfully!")
      setOpen(false)
    } catch (error) {
      console.error("Error adding budget:", error)
      toast.error("Failed to add budget category. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const selectIcon = (emoji: string) => {
    setFormData(prev => ({
      ...prev,
      icon: emoji
    }))
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || <Button className="bg-primary hover:bg-primary/90">+ New Budget</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Budget Category</DialogTitle>
            <DialogDescription>
              Create a new budget category to track your spending.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category Name</Label>
              <Input
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g., Groceries, Rent, Entertainment"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="limit">Monthly Budget ($)</Label>
              <Input
                id="limit"
                name="limit"
                type="number"
                min="1"
                step="0.01"
                value={formData.limit}
                onChange={handleChange}
                placeholder="e.g., 500"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Select Icon</Label>
              <div className="flex flex-wrap gap-2">
                {categoryIcons.map((icon) => (
                  <button
                    key={icon.emoji}
                    type="button"
                    className={`text-2xl p-2 rounded-full hover:bg-accent ${
                      formData.icon === icon.emoji ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => selectIcon(icon.emoji)}
                    title={icon.name}
                  >
                    {icon.emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Adding..." : "Add Budget"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
