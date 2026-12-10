import { ImmersiveHeader } from "@/components/layout/ImmersiveHeader";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

/** Galleria: solo foto reali delle serate. Le nuove foto vanno aggiunte qui man mano che sono disponibili. */
const PHOTOS = [
    {
        src: "/images/format/il-palqo/serata-envy-torino.webp",
        alt: "Pubblico che applaude durante una serata Il PalQo all’Envy, a Torino",
        caption: "Il PalQo · Envy, Torino",
    },
];

export default function GalleryPage() {
    return (
        <main className="min-h-screen bg-black-pure pb-24">
            <ImmersiveHeader
                id="gallery-hero"
                title="Le serate"
                highlight="in foto."
                subtitle="Foto delle serate Black Bulls Lab. L’archivio è in preparazione: aggiungiamo gli scatti man mano che li selezioniamo."
                mediaUrl="/images/brand/bg-stage-lights.webp"
            />

            <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-12 md:mt-16">
                <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {PHOTOS.map((photo) => (
                        <li key={photo.src}>
                            <figure className="border border-white/15">
                                <div className="relative aspect-[3/2] overflow-hidden">
                                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                                </div>
                                <figcaption className="px-5 py-4 font-syne text-xs uppercase tracking-[.12em] text-text-secondary">
                                    {photo.caption}
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>

                <div className="mt-14">
                    <Link
                        href="/format"
                        className="inline-flex min-h-12 items-center justify-center gap-3 bg-accent-gold text-black-pure px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        Scopri i format <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </main>
    );
}
