import { Link } from 'react-router-dom';

export default function Button({ 
  children, 
  to, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  type = 'button',
  className = '',
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-heading font-semibold rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-sage text-white hover:bg-sage-dark shadow-soft hover:shadow-medium',
    secondary: 'bg-white text-sage border-2 border-sage hover:bg-mint',
    ghost: 'bg-transparent text-sage hover:bg-mint/50',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClassName} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button 
      type={type}
      onClick={onClick} 
      disabled={disabled}
      className={combinedClassName}
      {...props}
    >
      {children}
    </button>
  );
}
