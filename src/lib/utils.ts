import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format, parseISO, isValid } from "date-fns"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format currency amount with proper locale and currency symbol
 * @param amount - The amount to format
 * @param currency - ISO 4217 currency code (defaults to USD)
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, currency: string = 'USD'): string {
  // Validate amount is a number
  if (typeof amount !== 'number' || isNaN(amount)) {
    return '$0.00'
  }

  // Validate currency code (ISO 4217 format)
  const currencyRegex = /^[A-Z]{3}$/
  const validCurrency = currencyRegex.test(currency) ? currency : 'USD'

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: validCurrency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  } catch (error) {
    // Fallback to USD if currency is not supported
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }
}

/**
 * Format date for display
 * @param date - Date string or Date object
 * @param formatString - Format pattern (defaults to 'MMM dd, yyyy')
 * @returns Formatted date string
 */
export function formatDate(date: string | Date, formatString: string = 'MMM dd, yyyy'): string {
  try {
    let dateObj: Date

    if (typeof date === 'string') {
      dateObj = parseISO(date)
    } else {
      dateObj = date
    }

    if (!isValid(dateObj)) {
      return 'Invalid Date'
    }

    return format(dateObj, formatString)
  } catch (error) {
    return 'Invalid Date'
  }
}

/**
 * Calculate total amount from an array of transactions
 * @param transactions - Array of transaction objects with amount property
 * @returns Total amount
 */
export function calculateTotal(transactions: Array<{ amount: number }>): number {
  if (!Array.isArray(transactions)) {
    return 0
  }

  return transactions.reduce((total, transaction) => {
    const amount = typeof transaction.amount === 'number' ? transaction.amount : 0
    return total + amount
  }, 0)
}

/**
 * Group transactions by category
 * @param transactions - Array of transaction objects
 * @returns Object with categories as keys and transaction arrays as values
 */
export function getTransactionsByCategory(
  transactions: Array<{ category: string; [key: string]: any }>
): Record<string, Array<{ category: string; [key: string]: any }>> {
  if (!Array.isArray(transactions)) {
    return {}
  }

  return transactions.reduce((grouped, transaction) => {
    const category = transaction.category || 'Uncategorized'
    
    if (!grouped[category]) {
      grouped[category] = []
    }
    
    grouped[category].push(transaction)
    return grouped
  }, {} as Record<string, Array<{ category: string; [key: string]: any }>>)
}

/**
 * Calculate percentage of a value relative to a total
 * @param value - The value to calculate percentage for
 * @param total - The total value
 * @returns Percentage as a number (0-100)
 */
export function calculatePercentage(value: number, total: number): number {
  if (typeof value !== 'number' || typeof total !== 'number' || total === 0) {
    return 0
  }

  return Math.round((value / total) * 100)
}

/**
 * Generate a random color for charts and visualizations
 * @param index - Optional index for consistent color generation
 * @returns HSL color string
 */
export function generateColor(index?: number): string {
  const colors = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
  ]

  if (typeof index === 'number') {
    return colors[index % colors.length]
  }

  return colors[Math.floor(Math.random() * colors.length)]
}

/**
 * Debounce function to limit the rate of function calls
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

/**
 * Copy text to clipboard with fallback
 * @param text - Text to copy
 * @returns Promise that resolves to boolean indicating success
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    } else {
      // Fallback for older browsers or non-secure contexts
      const textArea = document.createElement('textarea')
      textArea.value = text
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      textArea.style.top = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      const success = document.execCommand('copy')
      document.body.removeChild(textArea)
      return success
    }
  } catch (error) {
    console.error('Failed to copy text to clipboard:', error)
    return false
  }
}

/**
 * Validate email format
 * @param email - Email string to validate
 * @returns Boolean indicating if email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate a unique ID
 * @returns Unique string ID
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

/**
 * Truncate text to specified length
 * @param text - Text to truncate
 * @param length - Maximum length
 * @returns Truncated text with ellipsis if needed
 */
export function truncateText(text: string, length: number): string {
  if (typeof text !== 'string') {
    return ''
  }

  if (text.length <= length) {
    return text
  }

  return text.slice(0, length) + '...'
}