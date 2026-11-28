export const defaultTransition = {
    duration: 0.45,
    ease: [0.16, 1, 0.3, 1] as const,
};

export const slowTransition = {
    duration: 0.65,
    ease: [0.25, 1, 0.5, 1] as const,
};

export const smoothTransition = {
    duration: 0.4,
    ease: [0.16, 1, 0.3, 1] as const,
};

export const cinematicTransition = {
    duration: 0.45,
    ease: [0.23, 0.06, .032, 1] as const,
};

export const staggerTransition = {
    staggerChildren: 0.08,
    delayChildren: 0.04,
};

export const transitions = {
    default: defaultTransition,
    slow: slowTransition,
    smooth: smoothTransition,
    cinematic: cinematicTransition,
};