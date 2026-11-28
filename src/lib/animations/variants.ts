import type { Variants } from "motion/react";

export const animationVariants: Record<string, Variants> = {
    fadeUp: {
        hidden: {
            opacity: 0,
            y: 24,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            y: -20,
            filter: "blur(3px)",
        },
    },

    fadeDown: {
        hidden: {
            opacity: 0,
            y: -24,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            y: 20,
            filter: "blur(3px)",
        },
    },

    fadeLeft: {
        hidden: {
            opacity: 0,
            x: -28,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            x: 20,
            filter: "blur(3px)",
        },
    },

    fadeRight: {
        hidden: {
            opacity: 0,
            x: 28,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            x: 0,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            x: -20,
            filter: "blur(3px)",
        },
    },

    fadeIn: {
        hidden: {
            opacity: 0,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            filter: "blur(4px)",
        },
    },

    scaleIn: {
        hidden: {
            opacity: 0,
            scale: 0.95,
            filter: "blur(4px)",
        },
        visible: {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            scale: 1.03,
            filter: "blur(4px)",
        },
    },

    cinematicFade: {
        hidden: {
            opacity: 0,
            y: 20,
            scale: 0.97,
            filter: "blur(6px)",
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            y: -16,
            scale: 0.97,
            filter: "blur(4px)",
        },
    },

    blurIn: {
        hidden: {
            opacity: 0,
            filter: "blur(8px)",
        },
        visible: {
            opacity: 1,
            filter: "blur(0px)",
        },
        exit: {
            opacity: 0,
            filter: "blur(6px)",
        },
    },

    infiniteLoopUp: {
        hidden: { y: "0%" },
        visible: { y: "-50%" },
    },

    infiniteLoopDown: {
        hidden: { y: "-50%" },
        visible: { y: "0%" },
    },

    verticalLoop: {
        hidden: { y: "0%" },
        visible: { y: "-50%" },
    },
};