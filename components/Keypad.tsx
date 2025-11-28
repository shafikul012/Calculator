import React from 'react';
import { CalculatorButton, ButtonType } from '../types';
import { Delete, Eraser, Equal } from 'lucide-react';

interface KeypadProps {
  onPress: (btn: CalculatorButton) => void;
  showScientific: boolean;
  toggleScientific: () => void;
}

const BASIC_BUTTONS: CalculatorButton[] = [
  { label: 'C', value: 'clear', type: ButtonType.ACTION },
  { label: '(', value: '(', type: ButtonType.FUNCTION },
  { label: ')', value: ')', type: ButtonType.FUNCTION },
  { label: '÷', value: '/', type: ButtonType.OPERATOR },
  
  { label: '7', value: '7', type: ButtonType.NUMBER },
  { label: '8', value: '8', type: ButtonType.NUMBER },
  { label: '9', value: '9', type: ButtonType.NUMBER },
  { label: '×', value: '*', type: ButtonType.OPERATOR },
  
  { label: '4', value: '4', type: ButtonType.NUMBER },
  { label: '5', value: '5', type: ButtonType.NUMBER },
  { label: '6', value: '6', type: ButtonType.NUMBER },
  { label: '-', value: '-', type: ButtonType.OPERATOR },
  
  { label: '1', value: '1', type: ButtonType.NUMBER },
  { label: '2', value: '2', type: ButtonType.NUMBER },
  { label: '3', value: '3', type: ButtonType.NUMBER },
  { label: '+', value: '+', type: ButtonType.OPERATOR },
  
  { label: '0', value: '0', type: ButtonType.NUMBER },
  { label: '00', value: '00', type: ButtonType.NUMBER },
  { label: '.', value: '.', type: ButtonType.NUMBER },
  { label: '=', value: '=', type: ButtonType.ACTION },
];

const SCIENTIFIC_BUTTONS: CalculatorButton[] = [
  { label: 'sin', value: 'sin(', type: ButtonType.SCIENTIFIC },
  { label: 'cos', value: 'cos(', type: ButtonType.SCIENTIFIC },
  { label: 'tan', value: 'tan(', type: ButtonType.SCIENTIFIC },
  { label: 'log', value: 'log10(', type: ButtonType.SCIENTIFIC },
  { label: 'ln', value: 'log(', type: ButtonType.SCIENTIFIC },
  { label: 'π', value: 'pi', type: ButtonType.SCIENTIFIC },
  { label: 'e', value: 'e', type: ButtonType.SCIENTIFIC },
  { label: '^', value: '^', type: ButtonType.SCIENTIFIC },
  { label: '√', value: 'sqrt(', type: ButtonType.SCIENTIFIC },
  { label: '!', value: '!', type: ButtonType.SCIENTIFIC },
];

const Keypad: React.FC<KeypadProps> = ({ onPress, showScientific, toggleScientific }) => {
  
  const renderButton = (btn: CalculatorButton) => {
    let bgColor = 'bg-calc-surface hover:bg-gray-700';
    let textColor = 'text-white';
    
    if (btn.type === ButtonType.OPERATOR) {
      bgColor = 'bg-amber-500 hover:bg-amber-400';
      textColor = 'text-gray-900 font-bold';
    } else if (btn.type === ButtonType.ACTION && btn.value === '=') {
      bgColor = 'bg-cyan-500 hover:bg-cyan-400';
      textColor = 'text-gray-900 font-bold';
    } else if (btn.type === ButtonType.ACTION || btn.type === ButtonType.FUNCTION) {
      bgColor = 'bg-gray-700 hover:bg-gray-600';
      textColor = 'text-cyan-300';
    } else if (btn.type === ButtonType.SCIENTIFIC) {
      bgColor = 'bg-slate-800 hover:bg-slate-700';
      textColor = 'text-emerald-300 text-sm';
    }

    return (
      <button
        key={btn.value}
        onClick={() => onPress(btn)}
        className={`${bgColor} ${textColor} ${btn.span === 2 ? 'col-span-2' : ''} 
          h-14 md:h-16 rounded-xl flex items-center justify-center text-xl shadow-lg 
          active:scale-95 transition-transform duration-100 select-none`}
      >
         {btn.label}
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Scientific Toggle / Mobile view helper */}
      <div className="flex justify-between items-center px-1">
        <button 
            onClick={toggleScientific}
            className={`text-xs uppercase tracking-wider font-bold px-3 py-1 rounded-full transition-colors ${showScientific ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-800 text-gray-500'}`}
        >
            Scientific
        </button>
        <button 
            onClick={() => onPress({label: '⌫', value: 'backspace', type: ButtonType.ACTION})}
            className="text-red-400 hover:text-red-300 p-2"
        >
            <Delete size={24} />
        </button>
      </div>

      <div className={`grid gap-3 transition-all duration-300 ${showScientific ? 'grid-cols-5 md:grid-cols-8' : 'grid-cols-4'}`}>
         {/* Scientific Keys - Rendered conditionally or responsively */}
         {showScientific && (
            <div className="col-span-5 md:col-span-4 grid grid-cols-5 md:grid-cols-4 gap-3 contents">
                {SCIENTIFIC_BUTTONS.map(renderButton)}
            </div>
         )}
         
         {/* Basic Keys */}
         <div className={`contents`}>
            {BASIC_BUTTONS.map(renderButton)}
         </div>
      </div>
    </div>
  );
};

export default Keypad;