"use client";

import { forwardRef } from "react";
import {
    motion,
    type HTMLMotionProps,
} from "motion/react";

import { animationVariants } from "@/lib/animations/variants";
import {
    transitions,
    defaultTransition,
} from "@/lib/animations/transitions";

import type {
    AnimationVariant,
    AnimationTransition,
} from "@/types/animation";

type MotionTag =
    | "div"
    | "section"
    | "article"
    | "header"
    | "footer"
    | "main"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "p"
    | "span"
    | "button"
    | "a";

type AnimationTrigger = "mount" | "view" | "presence";

type AnimateProps = Omit<
    HTMLMotionProps<"div">,
    "transition" | "variants" | "initial" | "animate" | "whileInView"
> & {
    as?: MotionTag;
    variant?: AnimationVariant;
    transition?: AnimationTransition;

    trigger?: AnimationTrigger;

    delay?: number;
    duration?: number;

    once?: boolean;
    amount?: number;
};

const Animate = forwardRef<HTMLElement, AnimateProps>(
    (
        {
            as = "div",
            children,

            variant = "fadeUp",
            transition = "default",

            trigger = "view",

            delay = 0.2,
            duration = 1,

            once = true,
            amount = 0.05,

            ...props
        },
        ref
    ) => {
        const selectedVariant = animationVariants[variant];

        const selectedTransition =
            transitions[transition] ?? defaultTransition;

        const MotionComponent =
            motion[as as keyof typeof motion] as any;

        const transitionConfig = {
            ...selectedTransition,
            delay,
            ...(duration !== undefined
                ? { duration }
                : {}),
        };

        /*
         * Mount
         *
         * Component enters immediately after mount.
         */
        if (trigger === "mount") {
            return (
                <MotionComponent
                    ref={ref}
                    initial="hidden"
                    animate="visible"
                    variants={selectedVariant}
                    transition={transitionConfig}
                    {...props}
                >
                    {children}
                </MotionComponent>
            );
        }

        /*
         * Viewport
         *
         * Component animates when it enters viewport.
         * When once={false}, it smoothly animates out (leaving) when exiting viewport.
         */
        if (trigger === "view") {
            return (
                <MotionComponent
                    ref={ref}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{
                        once,
                        amount,
                        margin: "50px 0px 0px 0px",
                    }}
                    variants={selectedVariant}
                    transition={transitionConfig}
                    {...props}
                >
                    {children}
                </MotionComponent>
            );
        }

        /*
         * Presence
         *
         * AnimatePresence controls the lifecycle.
         */
        return (
            <MotionComponent
                ref={ref}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={selectedVariant}
                transition={transitionConfig}
                {...props}
            >
                {children}
            </MotionComponent>
        );
    }
);

Animate.displayName = "Animate";

export default Animate;