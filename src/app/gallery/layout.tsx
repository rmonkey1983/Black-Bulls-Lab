import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
    title: "Gallery",
    description:
        "Foto delle serate Black Bulls Lab a Torino. L'archivio è in preparazione.",
    alternates: { canonical: `${SITE_URL}/gallery` },
    robots: { index: false, follow: true },
    openGraph: {
        title: "Gallery | Black Bulls Lab",
        description: "Foto delle serate Black Bulls Lab a Torino.",
        images: [{ url: "/images/og/serata-envy.webp", width: 1200, height: 630, alt: "Black Bulls Lab" }],
        url: `${SITE_URL}/gallery`,
    },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
    return children;
}
