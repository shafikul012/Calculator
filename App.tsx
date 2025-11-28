import React, { useState, useEffect, useCallback } from 'react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import HistoryPanel from './components/HistoryPanel';
import { CalculatorButton, HistoryItem } from './types';
import { evaluateExpression } from './services/mathService';
import { explainResult } from './services/geminiService';
import { Bot, X } from 'lucide-react';

const App: React.FC = () => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showScientific, setShowScientific] = useState(false);
  const [aiMessage, setAiMessage] = useState<{title: string, text: string} | null>(null);
  const [isDone, setIsDone] = useState(false);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('procalc_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // Save history on change
  useEffect(() => {
    localStorage.setItem('procalc_history', JSON.stringify(history));
  }, [history]);

  // Auto-calculate effect
  useEffect(() => {
    if (!expression) {
      setResult('');
      return;
    }

    try {
      // Evaluate synchronously on every keystroke
      const res = evaluateExpression(expression);
      setResult(res);
    } catch (e) {
      // If the expression is incomplete (e.g., "2+"), clear the result
      // This allows the Display component to switch to "Input Mode"
      setResult('');
    }
  }, [expression]);

  const addToHistory = useCallback(() => {
    if (!expression || !result || result === 'Error') return;

    const newItem: HistoryItem = {
      id: Date.now().toString(),
      expression: expression,
      result: result,
      timestamp: Date.now(),
      isAiDerived: false
    };

    setHistory(prev => [newItem, ...prev]);
  }, [expression, result]);

  const handlePress = useCallback((btn: CalculatorButton) => {
    // Clear
    if (btn.value === 'clear') {
      setExpression('');
      setResult('');
      setIsDone(false);
      setAiMessage(null);
      return;
    }

    // Equal (Commit to history)
    if (btn.value === '=') {
      if (result && result !== 'Error') {
        addToHistory();
        setIsDone(true);
      } else {
        // If result is empty (invalid) or already Error, show Error feedback
        setResult('Error');
        setIsDone(true);
      }
      return;
    }
    
    // Backspace
    if (btn.value === 'backspace') {
       if (isDone) {
           setExpression('');
           setIsDone(false);
           if (result === 'Error') setResult('');
       } else {
           setExpression(prev => prev.slice(0, -1));
       }
       return;
    }

    // Input Handling
    if (isDone) {
        // If calculation was just finished
        if (['+', '-', '*', '/', '^', '%'].includes(btn.value)) {
            // If operator, continue with result... unless it was an Error
            if (result === 'Error') {
              setExpression('0' + btn.value);
            } else {
              setExpression(result + btn.value);
            }
        } else {
            // If number, start fresh
            setExpression(btn.value);
        }
        setIsDone(false);
    } else {
        // Normal append
        setExpression(prev => {
          // Prevent multiple decimals in the same number segment
          if (btn.value === '.' && prev.split(/[+\-*/]/).pop()?.includes('.')) {
            return prev;
          }
          return prev + btn.value;
        });
    }
  }, [isDone, result, addToHistory]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key;
      
      if (['/', '*'].includes(key)) e.preventDefault(); // Prevent browser quick search

      if (/[0-9]/.test(key)) {
          handlePress({ label: key, value: key, type: 'NUMBER' } as any);
      } else if (['+', '-', '*', '/', '^', '%', '(', ')'].includes(key)) {
          handlePress({ label: key, value: key, type: 'OPERATOR' } as any);
      } else if (key === '.') {
           handlePress({ label: '.', value: '.', type: 'NUMBER' } as any);
      } else if (key === 'Enter' || key === '=') {
          e.preventDefault();
          handlePress({ label: '=', value: '=', type: 'ACTION' } as any);
      } else if (key === 'Backspace') {
           handlePress({ label: '⌫', value: 'backspace', type: 'ACTION' } as any);
      } else if (key === 'Escape' || key.toLowerCase() === 'c') {
           handlePress({ label: 'C', value: 'clear', type: 'ACTION' } as any);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePress]);

  const handleExplain = async (item: HistoryItem) => {
    setAiMessage(null);
    try {
      const explanation = await explainResult(item.expression, item.result);
      setAiMessage({ title: "Analysis", text: explanation });
    } catch (e) {
      setAiMessage({ title: "Error", text: "Failed to generate analysis." });
    }
  };

  return (
    <div className="min-h-screen bg-calc-bg text-calc-text font-sans flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-6 h-[90vh] lg:h-[800px]">
        
        {/* Main Calculator Section */}
        <div className="flex-1 flex flex-col justify-center">
          
          {/* Contextual Message Popover */}
          {aiMessage && (
            <div className="mb-4 bg-indigo-900/30 border border-indigo-500/30 rounded-xl p-4 relative animate-fadeIn">
               <button onClick={() => setAiMessage(null)} className="absolute top-2 right-2 text-indigo-300 hover:text-white">
                   <X size={16} />
               </button>
               <div className="flex gap-3">
                   <Bot className="text-indigo-400 shrink-0 mt-1" size={20} />
                   <div>
                       <h3 className="text-indigo-300 text-sm font-bold uppercase mb-1">{aiMessage.title}</h3>
                       <p className="text-indigo-100 text-sm leading-relaxed">{aiMessage.text}</p>
                   </div>
               </div>
            </div>
          )}

          <div className="flex-1 bg-gray-900 rounded-3xl p-1 md:p-6 shadow-2xl border border-gray-800 flex flex-col relative max-h-[800px]">
             <Display 
                expression={expression} 
                result={result} 
                historyPreview={history[0]?.result || ''} 
             />
             <div className="flex-1 flex flex-col justify-end">
                <Keypad 
                    onPress={handlePress} 
                    showScientific={showScientific} 
                    toggleScientific={() => setShowScientific(!showScientific)} 
                />
             </div>
          </div>
        </div>

        {/* Sidebar (History) */}
        <div className="lg:w-80 hidden lg:block h-full">
           <HistoryPanel 
             history={history} 
             onSelect={(item) => {
                 setExpression(item.expression);
                 // Auto-calc will handle result, but we can set it explicitly to be safe
                 setResult(item.result); 
                 setIsDone(true); // Treat history selection as a completed state
             }} 
             onClear={() => setHistory([])}
             onExplain={handleExplain}
           />
        </div>
      </div>
    </div>
  );
};

export default App;