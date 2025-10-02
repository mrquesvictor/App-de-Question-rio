
import React from 'react';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  legend: string;
  name: string;
  options: RadioOption[];
  selectedValue: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ legend, name, options, selectedValue, onChange }) => (
  <fieldset>
    <legend className="text-sm font-medium text-gray-300 mb-2">{legend}</legend>
    <div className="space-y-2">
      {options.map((option) => (
        <div key={option.value} className="flex items-center">
          <input
            id={`${name}-${option.value}`}
            name={name}
            type="radio"
            value={option.value}
            checked={selectedValue === option.value}
            onChange={onChange}
            className="h-4 w-4 text-indigo-600 bg-gray-700 border-gray-500 focus:ring-indigo-500"
          />
          <label htmlFor={`${name}-${option.value}`} className="ml-3 block text-sm font-medium text-gray-300">
            {option.label}
          </label>
        </div>
      ))}
    </div>
  </fieldset>
);
