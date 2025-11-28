export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
  isAiDerived?: boolean;
}

export enum CalculatorMode {
  BASIC = 'BASIC',
  SCIENTIFIC = 'SCIENTIFIC'
}

export enum ButtonType {
  NUMBER = 'NUMBER',
  OPERATOR = 'OPERATOR',
  FUNCTION = 'FUNCTION',
  ACTION = 'ACTION',
  SCIENTIFIC = 'SCIENTIFIC'
}

export interface CalculatorButton {
  label: string;
  value: string;
  type: ButtonType;
  span?: number; // Grid column span
  desc?: string; // Tooltip/Aria description
}
