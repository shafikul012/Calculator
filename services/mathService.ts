import { create, all } from 'mathjs';

const config = { };
const math = create(all, config);

export const evaluateExpression = (expression: string): string => {
  try {
    // Basic sanitization
    let sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt');
    
    // Evaluate using mathjs
    const result = math.evaluate(sanitized);
    
    // Format the result to avoid floating point weirdness (e.g. 0.1 + 0.2)
    return math.format(result, { precision: 14 });
  } catch (error) {
    throw new Error("Invalid Expression");
  }
};

export const formatDisplay = (value: string): string => {
   // Helper to format numbers with commas for readability
   // This is a simple implementation, a robust one would use Intl.NumberFormat
   if (!value) return '';
   if (value === 'Error') return 'Error';
   
   // Don't format partial expressions easily, so we just return as is if it contains operators
   if (/[+\-*/^()]/.test(value)) return value;

   return value;
};
