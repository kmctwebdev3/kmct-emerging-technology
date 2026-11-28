"use client";

import { motion } from "motion/react";

import { staggerTransition } from "@/lib/animations/transitions";

type StaggerProps = {
    children: React.ReactNode;
    className?: string;
    delayChildren?: number;
    staggerChildren?: number;
    once?: boolean;
    amount?: number;
    margin?: string;
    trigger?: "view" | "mount";
};

export default function Stagger({
    children,
    className,
    delayChildren = 0,
    staggerChildren = 0.1,
    once = true,
    amount = 0.2,
    margin = "0px",
    trigger = "view",
}: StaggerProps) {
    const motionProps = trigger === "view"
        ? {
            initial: "hidden",
            whileInView: "visible",
            viewport: {
                once,
                amount,
                margin,
            },
        }
        : {
            initial: "hidden",
            animate: "visible",
        };

    return (
        <motion.div
            className={className}
            {...motionProps}
            variants={{
                hidden: {},
                visible: {},
            }}
            transition={{
                ...staggerTransition,
                delayChildren,
                staggerChildren,
            }}
        >
            {children}
        </motion.div>
    );
}