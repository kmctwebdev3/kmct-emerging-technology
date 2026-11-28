import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = {
    primary:
        "bg-brand-gradient text-white rounded-xl inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity font-medium text-sm",
    "muted-primary":
        "bg-brand-gradient text-white rounded-xl inline-flex items-center justify-center gap-2 hover:opacity-95 hover:-translate-y-0.5 hover:shadow-md transition-all font-bold text-sm shadow-sm",
    secondary:
        "rounded-full bg-secondary text-sm text-white transition-colors hover:opacity-90 inline-flex items-center justify-center",
    outline:
        "rounded-md border border-primary text-sm text-primary transition-colors hover:bg-primary hover:text-white inline-flex items-center justify-center",
    header:
        "rounded-xl bg-white text-sm text-primary transition-colors hover:bg-gray-100 inline-flex items-center justify-center",
    ghost:
        "bg-transparent hover:bg-black/5 text-gray-700 rounded-md inline-flex items-center justify-center transition-colors",
    icon:
        "flex items-center justify-center rounded-md transition-colors", // For hamburger/close
    iconCircle:
        "flex items-center justify-center rounded-full transition-colors border border-primary/30 text-primary hover:bg-primary hover:text-white shrink-0", // For carousel
    iconCircleOutline:
        "flex items-center justify-center rounded-full transition-colors border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 shadow-2xs shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20",
    iconCircleSolid:
        "flex items-center justify-center rounded-full transition-colors bg-primary hover:bg-primary/90 text-white shadow-2xs shrink-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20",
};

const buttonSizes = {
    default: "px-7 py-3.5",
    sm: "px-5 py-1.5",
    iconSm: "h-8 w-8",
    iconMd: "h-10 w-10",
    iconLg: "h-10 w-10 md:h-12 md:w-12",
    iconResponsive: "w-8 h-8 sm:w-9 sm:h-9",
    none: "",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: keyof typeof buttonVariants;
    size?: keyof typeof buttonSizes;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "default", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "max-w-full truncate text-center",
                    buttonVariants[variant],
                    buttonSizes[size],
                    "disabled:opacity-30 disabled:cursor-not-allowed",
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export default Button;
