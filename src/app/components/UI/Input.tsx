import { useState } from 'react';

interface InputProps {
  type: 'email' | 'password' | 'text';
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
}

export default function Input({ 
  type, 
  label, 
  value, 
  onChange, 
  required = false,
  placeholder 
}: InputProps) {
  const [error, setError] = useState('');

  const validateInput = (value: string) => {
    if (required && !value.trim()) {
      return 'Это поле обязательно для заполнения';
    }

    switch (type) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !emailRegex.test(value)) {
          return 'Введите корректный email';
        }
        break;

      case 'password':
        if (value && value.length < 6) {
          return 'Пароль должен быть не менее 6 символов';
        }
        break;

      default:
        break;
    }

    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    
    // Валидация при изменении
    const errorMessage = validateInput(newValue);
    setError(errorMessage);
  };

  const handleBlur = () => {
    // Финальная валидация при уходе с поля
    const errorMessage = validateInput(value);
    setError(errorMessage);
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      <input
        type={type}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={`
          w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'}
        `}
      />
      
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}