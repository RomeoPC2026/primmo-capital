
import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  onClick?: () => void;
  className?: string;
  href?: string;
  to?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '', 
  href, 
  to,
  disabled 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-sm font-bold transition-all duration-300 rounded-[4px]";
  
  const variants = {
    primary: "bg-navy text-white hover:opacity-90",
    secondary: "bg-beige text-navy border border-navy hover:bg-white",
    outline: "bg-transparent text-navy border border-navy hover:bg-beige"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (disabled) {
    return (
      <button className={`${combinedClasses} opacity-50 cursor-not-allowed`} disabled>
        {children}
      </button>
    );
  }

  if (to) {
    return (
      <Link to={to} className={combinedClasses} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combinedClasses} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

export default Button;
