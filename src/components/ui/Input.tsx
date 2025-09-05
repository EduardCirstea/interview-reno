import React from 'react';

interface InputProps {
  label: string;
  type?: 'text' | 'number' | 'email';
  value: string | number;
  onChange: (value: string | number) => void;
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
  className?: string;
  icon?: React.ReactNode;
  suffix?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  min,
  max,
  step,
  required = false,
  className = '',
  icon,
  suffix
}) => {
  const [displayValue, setDisplayValue] = React.useState<string>(
    type === 'number' ? (value === 0 ? '' : String(value)) : String(value)
  );

  React.useEffect(() => {
    if (type === 'number') {
      setDisplayValue(value === 0 ? '' : String(value));
    } else {
      setDisplayValue(String(value));
    }
  }, [value, type]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    if (type === 'number') {
      // Permite doar cifre, punct și minus
      if (inputValue === '' || /^-?\d*\.?\d*$/.test(inputValue)) {
        setDisplayValue(inputValue);
        
        if (inputValue === '' || inputValue === '-') {
          onChange(0);
        } else {
          const numericValue = parseFloat(inputValue);
          if (!isNaN(numericValue)) {
            onChange(numericValue);
          }
        }
      }
    } else {
      setDisplayValue(inputValue);
      onChange(inputValue);
    }
  };

  const handleBlur = () => {
    if (type === 'number') {
      const numericValue = parseFloat(displayValue);
      if (isNaN(numericValue) || numericValue < (min || 0)) {
        const defaultValue = min || 10;
        setDisplayValue(String(defaultValue));
        onChange(defaultValue);
      } else {
        // Formatează numărul pentru a elimina zero-urile inutile
        const formattedValue = numericValue.toString();
        setDisplayValue(formattedValue);
      }
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={displayValue}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          required={required}
          className={`input-field ${icon ? 'pl-10' : ''} ${suffix ? 'pr-12' : ''}`}
        />
        {suffix && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-gray-500 text-sm font-medium">{suffix}</span>
          </div>
        )}
      </div>
    </div>
  );
};