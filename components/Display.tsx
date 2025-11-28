import React from 'react';

interface DisplayProps {
  expression: string;
  result: string;
  historyPreview: string;
}

const Display: React.FC<DisplayProps> = ({ expression, result, historyPreview }) => {
  return (
    <div className="w-full bg-calc-display p-6 rounded-2xl mb-4 shadow-inner border border-gray-800 flex flex-col justify-end items-end h-40 md:h-48 relative overflow-hidden group">
        {/* Subtle grid background effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#38bdf8 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

      {/* Previous Calculation Preview */}
      <div className="text-calc-textDim text-sm md:text-base mb-1 font-mono opacity-60 h-6">
        {historyPreview}
      </div>

      {/* Current Expression */}
      <div className={`text-calc-textDim font-mono break-all text-right transition-all duration-300 ${result ? 'text-lg md:text-xl mb-1' : 'text-3xl md:text-4xl text-white'}`}>
        {expression || '0'}
      </div>

      {/* Result */}
      <div className={`font-mono font-bold break-all text-right transition-all duration-300 ${result ? 'text-4xl md:text-5xl opacity-100' : 'text-xl opacity-0 h-0'} ${result === 'Error' ? 'text-red-500' : 'text-white'}`}>
        {result === 'Error' ? 'Error' : (result ? `= ${result}` : '')}
      </div>
    </div>
  );
};

export default Display;