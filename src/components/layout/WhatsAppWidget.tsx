"use client";

import { MessageCircle } from "lucide-react";
import { buildWAUrl, WA_MESSAGES } from "@/lib/whatsapp";

export function WhatsAppWidget() {
    const href = buildWAUrl(WA_MESSAGES.default);

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            suppressHydrationWarning
            aria-label="Scrivici su WhatsApp"
            className="fixed bottom-24 left-4 md:bottom-28 md:left-auto md:right-8 z-40 group flex items-center"
        >
            {/* Button */}
            <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] group-hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] transition duration-300 group-hover:scale-110">
                {/* Pulse ring */}
                <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse opacity-20" />
                <MessageCircle size={26} className="text-white relative z-10" fill="white" />
            </div>

            {/* Tooltip label */}
            <span className="absolute right-full top-1/2 -translate-y-1/2 mr-3 pointer-events-none hidden md:flex items-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition duration-300 -translate-x-2 group-hover:translate-x-0 group-focus-visible:translate-x-0bg-[#0a0a0a] border border-white/10 text-white font-sans text-sm px-4 py-2 rounded-full whitespace-nowrap shadow-xl">
                Scrivici su WhatsApp
            </span>
        </a>
    );
}
