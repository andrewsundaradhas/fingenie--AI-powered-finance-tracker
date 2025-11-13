'use client'

import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Loader2, Sparkles, X, Download, FileText } from 'lucide-react';
import { saveAs } from 'file-saver';
import { format } from 'date-fns';

// Helper function to parse analysis text into structured data
const parseAnalysisText = (text: string) => {
  if (!text) return null;
  
  try {
    // Try to parse as JSON first
    if (text.trim().startsWith('{') || text.trim().startsWith('[')) {
      return JSON.parse(text);
    }
    
    // Fallback: Extract items with prices
    const lines = text.split('\n');
    const items = [];
    
    for (const line of lines) {
      if (line.includes('$')) {
        const priceMatch = line.match(/\$\s*([\d,.]+)/);
        const itemMatch = line.match(/(.+?)\s*\$\s*[\d,.]+/);
        
        if (priceMatch && itemMatch) {
          const price = parseFloat(priceMatch[1].replace(/,/g, ''));
          if (!isNaN(price)) {
            items.push({
              name: itemMatch[1].trim(),
              price: price,
              quantity: 1,
              category: 'Uncategorized'
            });
          }
        }
      }
    }
    
    if (items.length > 0) {
      return {
        merchant: 'Receipt',
        date: new Date().toISOString().split('T')[0],
        total: items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0),
        items: items
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error parsing analysis text:', error);
    return null;
  }
};

// Helper function to format analysis data as text
const formatAnalysisText = (data: any) => {
  if (!data) return 'No analysis available';
  
  try {
    if (typeof data === 'string') return data;
    
    let result = [];
    
    if (data.merchant) result.push(`Merchant: ${data.merchant}`);
    if (data.date) result.push(`Date: ${data.date}`);
    if (data.total !== undefined) result.push(`Total: $${data.total.toFixed(2)}`);
    
    if (data.items && Array.isArray(data.items) && data.items.length > 0) {
      result.push('\nItems:');
      data.items.forEach((item: any, index: number) => {
        result.push(`  ${index + 1}. ${item.name || 'Item'} - $${item.price?.toFixed(2) || '0.00'} ${item.quantity > 1 ? `(x${item.quantity})` : ''}`);
        if (item.category) result[result.length - 1] += ` [${item.category}]`;
      });
    }
    
    if (data.payment_method) result.push(`\nPayment Method: ${data.payment_method}`);
    if (data.tax_amount) result.push(`Tax: $${parseFloat(data.tax_amount).toFixed(2)}`);
    if (data.tip_amount) result.push(`Tip: $${parseFloat(data.tip_amount).toFixed(2)}`);
    
    if (data.total_savings_opportunities) {
      result.push('\nSavings Opportunities:');
      result.push(data.total_savings_opportunities);
    }
    
    return result.join('\n');
  } catch (error) {
    console.error('Error formatting analysis text:', error);
    return 'Error formatting analysis results';
  }
};

const ImageAnalysis = ({ file, onClose }: { file: File, onClose: () => void }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [analysisData, setAnalysisData] = useState<any>(null);

  const analyzeImage = async () => {
    if (!file) {
      setError('No file provided for analysis');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setShowAnalysis(true);
    
    console.log('Starting image analysis for file:', file.name);
    
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      console.log('Sending request to API...');
      
      const response = await fetch('/api/analyze-image', {
        method: 'POST',
        body: formData,
      });
      
      // First, check if the response is OK
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
          console.error('API Error Response:', errorData);
        } catch (e) {
          console.error('Failed to parse error response:', e);
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        throw new Error(errorData?.error || `API request failed with status ${response.status}`);
      }
      
      const responseData = await response.json();
      console.log('API Response Data:', responseData);
      
      // Handle the response data structure
      if (responseData.success === false) {
        throw new Error(responseData.error || 'Failed to analyze image');
      }
      
      // Check if we have analysis data in the response
      const result = responseData.analysis || responseData;
      
      if (typeof result === 'string') {
        // If the response is a string, use it as the analysis text
        setAnalysis(result);
        
        // Try to parse structured data from the text
        const parsedData = parseAnalysisText(result);
        if (parsedData) {
          setAnalysisData(parsedData);
        }
      } else if (typeof result === 'object' && result !== null) {
        // If the response is an object, use it as structured data
        setAnalysisData(result);
        setAnalysis(formatAnalysisText(result));
      } else {
        throw new Error('Unexpected response format from the API');
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.error || error?.message || 'Failed to analyze image. Please try again.';
      console.error('Error in analyzeImage:', {
        error,
        message: errorMessage,
        stack: process.env.NODE_ENV === 'development' ? error?.stack : undefined
      });
      setError(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };
  
  const exportToCSV = () => {
    if (!analysisData) return;
    
    let csvContent = 'Item,Category,Price,Date\n';
    
    try {
      if (analysisData.items && Array.isArray(analysisData.items) && analysisData.items.length > 0) {
        analysisData.items.forEach((item: any) => {
          const itemName = item.name || item.item || '';
          const category = item.category || 'Uncategorized';
          const price = item.price || '0';
          const date = item.date || new Date().toISOString().split('T')[0];
          
          csvContent += `"${itemName}","${category}",${price},${date}\n`;
        });
      } else if (analysis) {
        // Fallback to basic export if no structured data
        csvContent = 'Analysis\n';
        csvContent += analysis;
      } else {
        csvContent = 'No data available for export';
      }
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      saveAs(blob, `expense-analysis-${new Date().toISOString().split('T')[0]}.csv`);
    } catch (error) {
      console.error('Error exporting to CSV:', error);
      setError('Failed to export data. Please try again.');
    }
  };
  
  const exportToText = () => {
    const blob = new Blob([analysis || ''], { type: 'text/plain;charset=utf-8' });
    saveAs(blob, `expense-analysis-${new Date().toISOString().split('T')[0]}.txt`);
  };

  return (
    <Card className="mt-4 p-4 border border-primary/20 bg-card/90 backdrop-blur-sm shadow-sm">
      <div className="flex justify-between items-center mb-3">
        <h4 className="font-medium">AI Analysis</h4>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-destructive/20 rounded transition-colors"
        >
          <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
        </button>
      </div>
      
      <div className="space-y-3">
        <div className="flex gap-2">
          <Button 
            onClick={analyzeImage} 
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Analyze Receipt
              </>
            )}
          </Button>
          
          {analysis && (
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={exportToCSV}
                className="gap-2"
              >
                <FileText className="h-4 w-4" />
                Export CSV
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={exportToText}
                className="gap-2"
              >
                <Download className="h-4 w-4" />
                Export TXT
              </Button>
            </div>
          )}
        </div>
        
        {error && (
          <div className="text-sm text-destructive p-3 bg-destructive/10 rounded-md">
            {error}
          </div>
        )}
        
        {analysis && (
          <div className="space-y-4">
        <div className="p-4 bg-gradient-to-r from-card to-card border border-primary/20 rounded-lg shadow-sm">
          <h5 className="font-semibold text-foreground mb-3 flex items-center gap-2 text-base">
            <span className="bg-primary/10 p-1.5 rounded-full">📊</span>
            <span>Receipt Analysis</span>
          </h5>
          <div className="prose prose-sm max-w-none text-foreground/95 dark:text-foreground/90" 
               style={{
                 lineHeight: '1.6',
                 fontSize: '0.875rem'
               }}
               dangerouslySetInnerHTML={{ 
                 __html: analysis
                   .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') // Bold
                   .replace(/\n\s*\n/g, '</p><p class="mb-3">') // Paragraphs with margin
                   .replace(/\n/g, '<br>') // Line breaks
                   .replace(/✅/g, '✅ ') // Add space after checkmarks
                   .replace(/💰/g, '💰 ') // Add space after money bag
                   .replace(/💡/g, '💡 ') // Add space after bulb
                   .replace(/📌/g, '📌 ') // Add space after pin
                   .replace(/(\d+)\./g, '<br/><strong class="text-foreground">$1.</strong>') // Numbered lists
                   .replace(/•/g, '• ') // Bullet points
               }} 
          />
        </div>
        
        <div className="p-4 bg-green-50/70 dark:bg-green-900/20 border border-green-200 dark:border-green-500/30 rounded-lg">
          <h5 className="font-semibold text-green-700 dark:text-green-300 mb-3 flex items-center gap-2">
            <span className="bg-green-100 dark:bg-green-500/20 p-1.5 rounded-full">💡</span>
            <span>Smart Saving Tips</span>
          </h5>
          <ul className="space-y-2.5 text-sm text-foreground/90 pl-1">
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-0.5">•</span>
              <span>Consider buying in bulk for frequently purchased items</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-0.5">•</span>
              <span>Look for store brands which are often 20-30% cheaper</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-0.5">•</span>
              <span>Check for coupons or cashback offers before shopping</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-0.5">•</span>
              <span>Plan meals ahead to reduce impulse purchases</span>
            </li>
          </ul>
        </div>
      </div>
        )}
      </div>
    </Card>
  );
};

export default ImageAnalysis;
