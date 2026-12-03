import React from 'react';
import Link from 'next/link';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'default',
  href,
  className = '',
  ...props 
}) {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 gap-2";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90 shadow-md font-semibold",
    secondary: "bg-white text-primary hover:bg-secondary shadow-md font-semibold",
    outline: "border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
    ghost: "text-white/70 hover:text-white",
    icon: "bg-white/10 hover:bg-white/20 text-white shadow-md backdrop-blur-sm border border-white/10"
  };

  const sizes = {
    default: "px-7 py-3 rounded-xl text-sm font-semibold",
    sm: "px-5 py-2.5 rounded-full text-xs font-semibold",
    icon: "w-11 h-11 rounded-full",
    none: "" // For overriding with custom classes
  };

  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.default} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
