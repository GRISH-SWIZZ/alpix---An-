import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function FormInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  autoComplete,
  name,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === 'password';
  const inputType = isPasswordField && showPassword ? 'text' : type;

  return (
    <div className="mb-4">
      {label && (
        <label className="block font-heading text-sm font-medium text-black mb-2">
          {label}
          {required && <span className="text-sage ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`w-full px-4 py-3 bg-white border-2 rounded-lg font-body text-base transition-all duration-300 focus:outline-none ${
            error
              ? 'border-red-500 focus:border-red-600 focus:ring-1 focus:ring-red-200'
              : 'border-gray-200 focus:border-sage focus:ring-1 focus:ring-sage/10'
          } ${disabled ? 'bg-gray-50 cursor-not-allowed text-gray-500' : ''}`}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-sage transition-colors"
            disabled={disabled}
          >
            {showPassword ? (
              <EyeOff className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Eye className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-sm mt-1 font-body">{error}</p>
      )}
    </div>
  );
}
