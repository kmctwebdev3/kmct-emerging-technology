import React from 'react';

export default function Heading({ 
  children, 
  level = 2, 
  className = '',
  ...props 
}) {
  const Tag = `h${level}`;
  
  const baseStyles = "font-bold leading-tight break-words";
  
  const levels = {
    1: "text-2xl sm:text-3xl md:text-[34px] lg:text-4xl",
    2: "text-xl sm:text-2xl md:text-[28px] lg:text-3xl",
    3: "text-base sm:text-lg md:text-xl",
    4: "text-sm sm:text-base md:text-lg",
    5: "text-xs sm:text-sm md:text-base font-semibold",
    6: "text-[11px] sm:text-xs font-semibold uppercase tracking-wider"
  };

  const defaultColor = className.includes('text-') ? '' : 'text-dark';
  const classes = `${baseStyles} ${levels[level] || levels[2]} ${defaultColor} ${className}`.trim();

  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}
