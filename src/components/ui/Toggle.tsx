import React from 'react';

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  label,
  checked,
  onChange,
  description,
  icon,
  className = ''
}) => {
  const handleToggle = () => {
    onChange(!checked);
  };

  return (
    <div 
      className={`flex items-start space-x-3 p-4 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors duration-200 cursor-pointer select-none ${checked ? 'bg-blue-50 border-blue-300' : ''} ${className}`}
      onClick={handleToggle}
    >
      <div className="flex items-center h-5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 pointer-events-none"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          {icon && (
            <div className={`transition-colors duration-200 ${checked ? 'text-blue-600' : 'text-gray-400'}`}>
              {icon}
            </div>
          )}
          <label className="text-sm font-medium text-gray-900 cursor-pointer select-none">
            {label}
          </label>
        </div>
        {description && (
          <p className="text-sm text-gray-500 mt-1">{description}</p>
        )}
      </div>
    </div>
  );
};