
import React from 'react';
import { formatNumberWithCommas } from '../utils/format';

interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: string;
  onChange: (value: string) => void;
}

const CurrencyInput: React.FC<CurrencyInputProps> = ({ value, onChange, className, ...props }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value: inputValue } = e.target;
    const numericValue = inputValue.replace(/,/g, '');

    if (numericValue === '' || /^\d*\.?\d*$/.test(numericValue)) { // Allow decimals
      onChange(formatNumberWithCommas(numericValue));
    }
  };

  const baseClasses = "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500";

  return (
    <input
      type="text"
      inputMode="decimal"
      value={value}
      onChange={handleChange}
      className={`${baseClasses} ${className}`}
      {...props}
    />
  );
};

export default CurrencyInput;
