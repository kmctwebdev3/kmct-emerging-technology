'use client'

import { OptimizedImage } from "@/components/ui/image/OptimizedImage";
import type { HeroData } from "@/types/hero.types";
import Container from "@/components/layout/Container";
import { Animate } from "@/components/animations";

type PageHeroProps = {
    data?: HeroData | null;
    className?: string;
};

export default function PageHero({
    data,
    className = "",
}: PageHeroProps) {
    if (!data) return null;
    const { title, description, backgroundImage, imageAlt } = data;

    return (
        <section
            className={`relative min-h-65 sm:min-h-80 md:min-h-[50vh] lg:min-h-[60vh] overflow-hidden ${className}`}
        >
            {/* Background Image */}
            {backgroundImage && (
                <OptimizedImage
                    src={backgroundImage}
                    alt={imageAlt || title || "Hero Background"}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                    containerClassName="absolute inset-0"
                />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70" />

            {/* Content */}
            <Container className="relative z-10 flex min-h-65 sm:min-h-80 md:min-h-[50vh] lg:min-h-[60vh] items-center lg:items-end py-12 sm:py-16 md:py-18 lg:pb-16 xl:pb-20">
                <div className="max-w-4xl">
                    <Animate variant="fadeUp" duration={0.6}>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white tracking-tight break-words">
                            {title}
                        </h1>
                    </Animate>
                    {description && (
                        <Animate variant="fadeUp" delay={0.15} duration={0.6}>
                            <p className="mt-3 sm:mt-4 max-w-4xl text-xs sm:text-sm md:text-base leading-relaxed text-white/85 break-words">
                                {description}
                            </p>
                        </Animate>
                    )}
                </div>
            </Container>
        </section>
    );
}
