"use client";

import React from "react";
import { twMerge } from "tailwind-merge";

export interface InfiniteVerticalLoopProps {
    children: React.ReactNode;
    /**
     * Direction of vertical loop animation
     * @default 'up'
     */
    direction?: "up" | "down";
    /**
     * Duration in seconds for full loop cycle
     * @default 20
     */
    speed?: number;
    /**
     * Should the animation pause when hovered?
     * @default true
     */
    pauseOnHover?: boolean;
    className?: string;
    /**
     * Class applied to the inner animated flex container
     */
    innerClassName?: string;
    /**
     * Custom gap styling for children sets
     * @default 'gap-4'
     */
    gapClassName?: string;
}

export function InfiniteVerticalLoop({
    children,
    direction = "up",
    speed = 20,
    pauseOnHover = true,
    className,
    innerClassName,
    gapClassName = "gap-4",
}: InfiniteVerticalLoopProps) {
    const animationName = direction === "up" ? "infinite-loop-up" : "infinite-loop-down";

    return (
        <div
            className={twMerge(
                "relative h-full w-full overflow-hidden select-none",
                className
            )}
        >
            <style jsx global>{`
                @keyframes infinite-loop-up {
                    0% {
                        transform: translateY(0%);
                    }
                    100% {
                        transform: translateY(-50%);
                    }
                }

                @keyframes infinite-loop-down {
                    0% {
                        transform: translateY(-50%);
                    }
                    100% {
                        transform: translateY(0%);
                    }
                }
            `}</style>

            <div
                className={twMerge(
                    "flex flex-col w-full",
                    pauseOnHover && "hover:[animation-play-state:paused]",
                    innerClassName
                )}
                style={{
                    animationName,
                    animationDuration: `${speed}s`,
                    animationTimingFunction: "linear",
                    animationIterationCount: "infinite",
                }}
            >
                {/* Set 1 */}
                <div className={twMerge("flex flex-col w-full shrink-0", gapClassName)}>
                    {children}
                </div>

                {/* Set 2 (Duplicate for Seamless Infinite Loop) */}
                <div
                    className={twMerge("flex flex-col w-full shrink-0", gapClassName)}
                    aria-hidden="true"
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

export default InfiniteVerticalLoop;
