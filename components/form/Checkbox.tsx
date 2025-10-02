
import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, name, ...props }) => (
  <div className="relative flex items-start">
    <div className="flex items-center h-5">
      <input
        id={name}
        name={name}
        type="checkbox"
        {...props}
        className="h-4 w-4 text-indigo-600 bg-gray-700 border-gray-500 rounded focus:ring-indigo-500"
      />
    </div>
    <div className="ml-3 text-sm">
      <label htmlFor={name} className="font-medium text-gray-300">{label}</label>
    </div>
  </div>
);
