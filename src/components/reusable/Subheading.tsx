import React from 'react';

export type SubheadingColor = 'primary' | 'gray' | 'white';

export interface SubheadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  color?: SubheadingColor;
  className?: string;
}

export function Subheading({
  children,
  color = 'gray',
  className = '',
  ...props
}: SubheadingProps) {
  const colorStyles: Record<SubheadingColor, string> = {
    primary: 'text-primary',
    gray: 'text-gray-400',
    white: 'text-white',
  };

  return (
    <h4
      className={`${colorStyles[color] || colorStyles.gray} font-bold tracking-[0.2em] uppercase mb-4 text-xs md:text-sm break-words ${className}`}
      {...props}
    >
      {children}
    </h4>
  );
}

export default Subheading;
