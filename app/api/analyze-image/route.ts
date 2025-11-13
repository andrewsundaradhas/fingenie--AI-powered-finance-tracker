import { NextResponse } from 'next/server';

// Predefined analysis templates
const RECEIPT_ANALYSES = [
  // Grocery Store Receipts
  {
    id: 'grocery-1',
    merchant: 'FreshMart Groceries',
    date: '2023-11-15',
    total: 156.78,
    items: [
      { name: 'Organic Bananas', price: 2.99, quantity: 2, category: 'Produce' },
      { name: 'Free-Range Eggs', price: 5.49, quantity: 1, category: 'Dairy' },
      { name: 'Whole Grain Bread', price: 4.99, quantity: 1, category: 'Bakery' },
      { name: 'Grass-Fed Beef', price: 12.99, quantity: 1.5, category: 'Meat' },
      { name: 'Organic Spinach', price: 3.99, quantity: 1, category: 'Produce' },
    ],
    payment_method: 'Credit Card',
    tax_amount: 12.35,
    tip_amount: 0,
    analysis: {
      spendingBreakdown: {
        produce: 8.97,
        dairy: 5.49,
        bakery: 4.99,
        meat: 19.49
      },
      savingsOpportunities: [
        'Consider buying non-organic bananas to save 30%',
        'Local farmer\'s market may have better prices on produce',
        'Buying in bulk could reduce per-unit costs for eggs and bread'
      ],
      budgetImpact: 'This purchase used 31% of your weekly grocery budget',
      recommendations: [
        'Try store-brand products for 15-20% savings',
        'Use loyalty program for additional discounts',
        'Plan meals to reduce food waste'
      ]
    }
  },
  // Electronics Store Receipt
  {
    id: 'electronics-1',
    merchant: 'TechHaven Electronics',
    date: '2023-11-14',
    total: 1299.99,
    items: [
      { name: 'Wireless Earbuds Pro', price: 199.99, quantity: 1, category: 'Audio' },
      { name: 'Smartphone Case', price: 39.99, quantity: 1, category: 'Accessories' },
      { name: 'Screen Protector', price: 29.99, quantity: 2, category: 'Accessories' },
      { name: 'Wireless Charger', price: 34.99, quantity: 1, category: 'Charging' },
    ],
    payment_method: 'Credit Card',
    tax_amount: 104.00,
    warranty_offered: true,
    analysis: {
      spendingBreakdown: {
        audio: 199.99,
        accessories: 99.97,
        charging: 34.99
      },
      savingsOpportunities: [
        'Consider waiting for Black Friday sales for up to 30% off',
        'Check manufacturer website for student/military discounts',
        'Consider refurbished models for significant savings'
      ],
      budgetImpact: 'This purchase used 43% of your monthly electronics budget',
      recommendations: [
        'Consider if all accessories are immediately necessary',
        'Look for bundle deals when purchasing multiple items',
        'Check if your credit card offers extended warranty'
      ]
    }
  },
  // Restaurant Receipt
  {
    id: 'restaurant-1',
    merchant: 'Bella Cucina Italian',
    date: '2023-11-13',
    total: 187.45,
    items: [
      { name: 'Margherita Pizza', price: 18.99, quantity: 2, category: 'Main Course' },
      { name: 'Caesar Salad', price: 12.99, quantity: 1, category: 'Appetizer' },
      { name: 'Tiramisu', price: 8.99, quantity: 2, category: 'Dessert' },
      { name: 'Red Wine', price: 12.00, quantity: 3, category: 'Beverage' },
    ],
    payment_method: 'Credit Card',
    tax_amount: 15.02,
    tip_amount: 37.49,
    party_size: 4,
    analysis: {
      spendingBreakdown: {
        food: 59.96,
        drinks: 36.00,
        dessert: 17.98,
        tip: 37.49
      },
      savingsOpportunities: [
        'Consider ordering water instead of wine to save $36',
        'Lunch specials are 20% cheaper than dinner',
        'Happy hour offers 2-for-1 drinks from 3-6pm'
      ],
      budgetImpact: 'This meal used 25% of your weekly dining out budget',
      recommendations: [
        'Share desserts to reduce costs',
        'Check for online coupons before dining',
        'Consider takeout to save on tip and drinks'
      ]
    }
  },
  // Add more receipt templates as needed...
];

// Helper function to get a random analysis
const getRandomAnalysis = () => {
  const randomIndex = Math.floor(Math.random() * RECEIPT_ANALYSES.length);
  return RECEIPT_ANALYSES[randomIndex];
};

export async function POST(request: Request) {
  try {
    // Get the image file from the request
    const formData = await request.formData();
    const imageFile = formData.get('image') as File | null;

    if (!imageFile) {
      return NextResponse.json(
        { error: 'No image file provided' },
        { status: 400 }
      );
    }

    // In a real implementation, you would process the image here
    // For now, we'll return a random analysis
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Get a random analysis from our predefined templates
    const analysis = getRandomAnalysis();

    return NextResponse.json({ 
      success: true,
      analysis: analysis,
      message: 'Receipt analyzed successfully',
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Error analyzing image:', error);
    
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to analyze image',
        details: error.message || 'Unknown error',
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}
