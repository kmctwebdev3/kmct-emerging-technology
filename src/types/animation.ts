export type AnimationVariant =
    | "fadeUp"
    | "fadeDown"
    | "fadeLeft"
    | "fadeRight"
    | "fadeIn"
    | "scaleIn"
    | "cinematicFade"
    | "blurIn"
    | "infiniteLoopUp"
    | "infiniteLoopDown"
    | "verticalLoop";

export type AnimationTransition = "default" | "slow" | "smooth" | "cinematic";

export type AnimationTrigger = "view" | "mount" | "presence";

export type AnimateProps = {
    variant?: AnimationVariant;
    transition?: AnimationTransition;
    delay?: number;
    duration?: number;
    once?: boolean;
    amount?: number;
    pauseOnHover?: boolean;
    loop?: boolean;
    trigger?: AnimationTrigger;
};

