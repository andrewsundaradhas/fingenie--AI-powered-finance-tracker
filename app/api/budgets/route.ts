import { NextResponse } from 'next/server';

// Use the Web Crypto API for generating UUIDs
const generateUUID = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

// Define the Budget type
interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  icon: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

// In-memory storage (replace with a database in production)
let budgets: Budget[] = [];

// Helper function to save budgets to local storage
const saveBudgets = (): void => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('budgets', JSON.stringify(budgets));
    } catch (error) {
      console.error('Error saving budgets to localStorage:', error);
    }
  }
};

// Load budgets from local storage on server start
if (typeof window !== 'undefined') {
  const savedBudgets = localStorage.getItem('budgets');
  if (savedBudgets) {
    try {
      budgets = JSON.parse(savedBudgets);
    } catch (error) {
      console.error('Error parsing budgets from localStorage:', error);
    }
  }
}

export async function GET(): Promise<NextResponse> {
  try {
    return NextResponse.json(budgets);
  } catch (error) {
    console.error('Error fetching budgets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch budgets' },
      { status: 500 }
    );
  }
}

interface BudgetInput {
  category: string;
  limit: number | string;
  icon: string;
  color: string;
  spent?: number;
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const newBudget: BudgetInput = await request.json();
    
    // Validate required fields
    if (!newBudget.category || !newBudget.limit) {
      return NextResponse.json(
        { error: 'Category name and limit are required' },
        { status: 400 }
      );
    }

    // Create new budget with default values
    const budgetWithDefaults: Budget = {
      id: generateUUID(),
      category: String(newBudget.category || ''),
      limit: typeof newBudget.limit === 'string' ? parseFloat(newBudget.limit) : newBudget.limit,
      spent: typeof newBudget.spent === 'number' ? newBudget.spent : 0,
      icon: String(newBudget.icon || '💰'),
      color: String(newBudget.color || 'from-gray-500 to-gray-600'),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Add to budgets array
    budgets.push(budgetWithDefaults);
    saveBudgets();

    return NextResponse.json(budgetWithDefaults, { status: 201 });
  } catch (error) {
    console.error('Error creating budget:', error);
    return NextResponse.json(
      { error: 'Failed to create budget' },
      { status: 500 }
    );
  }
}

// Add other HTTP methods (PUT, DELETE) as needed

// This is a workaround for the build error
// In a real app, you would use a proper database
if (typeof window === 'undefined') {
  // Server-side code
  globalThis.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
    key: () => null,
    length: 0
  } as any;
}
