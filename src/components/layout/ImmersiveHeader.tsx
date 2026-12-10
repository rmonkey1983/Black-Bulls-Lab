"use client";

import { useGSAP } from "@/hooks/useGSAP";
import { animateHeroText, animateFade } from "@/lib/gsapAnimations";

import Image from "next/image";

interface ImmersiveHeaderProps {
    title: string;
    highlight?: string;
    subtitle?: string;
    mediaUrl?: string; // image or video
    mediaType?: "image" | "video";
    align?: "center" | "left";
    id?: string;
}

/** Hero delle pagine di servizio (privacy, cookie, gallery): stesso schema degli hero di /eventi-privati. */
export function ImmersiveHeader({
    title,
    highlight,
    subtitle,
    mediaUrl,
    mediaType = "image",
    align = "left",
    id
}: ImmersiveHeaderProps) {

    useGSAP(() => {
        if (id) {
            animateHeroText(`#${id}`, 0.3);
            animateFade(`#${id}-subtitle`, "up", 0.5);
        }
    }, [id]);

    const centered = align === "center";

    return (
        <section id={id} className="relative overflow-hidden border-b border-white/10">
            {mediaUrl && mediaType === "image" && (
                <Image src={mediaUrl} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black-pure via-black-pure/70 to-black-pure/30" />

            <div className={`relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-14 md:pt-40 md:pb-20 ${centered ? "text-center" : ""}`}>
                <h1 className={`line font-serif max-w-5xl text-4xl md:text-6xl lg:text-7xl leading-[.95] text-white ${centered ? "mx-auto" : ""}`}>
                    {title}
                    {highlight && <span className="text-accent-gold italic"> {highlight}</span>}
                </h1>

                {subtitle && (
                    <p id={`${id}-subtitle`} className={`gsap-fade max-w-2xl text-lg text-zinc-200 leading-relaxed mt-6 ${centered ? "mx-auto" : ""}`}>
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
}
