
import Link from "next/link";
import type { AnchorHTMLAttributes, ComponentProps, ReactNode } from "react";
import { FiArrowRight } from "react-icons/fi";
import { cn } from "@/lib/utils";

export type ButtonLinkVariant =
    | "primary"
    | "outline"
    | "header"
    | "arrow"
    | "link"
    | "secondary"
    | "ghost";

export type ButtonLinkSize = "xs" | "sm" | "md" | "lg" | "none";

export interface ButtonLinkProps
    extends Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        "href" | "className" | "children"
    > {
    href: ComponentProps<typeof Link>["href"];
    children: ReactNode;
    variant?: ButtonLinkVariant;
    size?: ButtonLinkSize;
    showArrow?: boolean;
    className?: string;
}

const baseStyles =
    "inline-flex items-center justify-center gap-2 transition-colors duration-200 " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
    "focus-visible:ring-offset-2 max-w-full truncate";

const variantStyles: Record<ButtonLinkVariant, string> = {
    primary:
        "rounded-xl bg-primary text-white font-medium " +
        "hover:bg-primary/90 hover:shadow-xs active:scale-[0.99]",

    outline:
        "rounded-xl border border-primary text-primary font-medium " +
        "hover:bg-primary hover:text-white",

    header:
        "rounded-xl bg-white text-primary font-medium shadow-xs hover:bg-gray-100",

    arrow:
        "justify-start gap-1.5 font-bold tracking-wider " +
        "text-primary group/btn hover:text-primary/90",

    link:
        "justify-start gap-1.5 font-semibold text-primary " +
        "group/btn hover:text-primary/80",

    secondary:
        "rounded-full bg-secondary text-dark font-medium hover:bg-secondary/80",

    ghost:
        "rounded-xl bg-transparent text-dark hover:bg-black/5",
};

const sizeStyles: Record<ButtonLinkSize, string> = {
    xs: "rounded-lg px-3.5 py-1.5 text-xs",
    sm: "rounded-lg px-5 py-2 text-xs sm:text-sm",
    md: "rounded-xl px-7 py-3.5 text-sm",
    lg: "rounded-xl px-8 py-4 text-base",
    none: "",
};

const textVariants: ButtonLinkVariant[] = ["arrow", "link"];

export function ButtonLink({
    children,
    variant = "primary",
    size = "md",
    showArrow,
    className,
    href,
    ...props
}: ButtonLinkProps) {
    const isTextVariant = textVariants.includes(variant);
    const shouldShowArrow = showArrow ?? isTextVariant;

    return (
        <Link
            href={href}
            className={cn(
                baseStyles,
                variantStyles[variant],
                isTextVariant ? sizeStyles.none : sizeStyles[size],
                isTextVariant && {
                    "text-[11px]": size === "xs",
                    "text-xs": size === "sm",
                    "text-xs sm:text-[13px]": size === "md",
                    "text-sm md:text-base": size === "lg",
                },
                className
            )}
            {...props}
        >
            {children}

            {shouldShowArrow && (
                <FiArrowRight
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1"
                />
            )}
        </Link>
    );
}

export default ButtonLink;
