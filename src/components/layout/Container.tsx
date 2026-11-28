import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
    children: ReactNode;
    className?: string;
};

const Container = ({ children, className }: ContainerProps) => {
    return (
        <div
            className={cn(
                "mx-auto w-full px-6 md:px-12 lg:px-20",
                className
            )}
        >
            {children} 
        </div>
    );
};

export default Container;