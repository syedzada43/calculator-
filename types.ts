export enum ButtonType {
  Number = 'NUMBER',
  Operator = 'OPERATOR',
  Action = 'ACTION',
  Scientific = 'SCIENTIFIC'
}

export interface HistoryItem {
  expression: string;
  result: string;
}

export interface KeypadButton {
  label: string;
  value: string;
  type: ButtonType;
  className?: string; // Optional tailwind override
  action?: () => void;
}
