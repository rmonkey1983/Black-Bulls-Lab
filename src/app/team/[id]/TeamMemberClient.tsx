"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { ArrowLeft, ArrowRight, Instagram, Star, Award, BookOpen } from "lucide-react";
import { CONTACT_WHATSAPP } from "@/lib/constants";
import { TeamMember } from "@/lib/teamData";

interface TeamMemberClientProps {
  member: TeamMember;
}

export function TeamMemberClient({ member }: TeamMemberClientProps) {
  const [imageError, setImageError] = React.useState(false);

  useGSAP(() => {
    // Reveal animation for specific profile content
    gsap.from(".profile-content", {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2
    });
  }, [member.id]);

  const whatsappMessage = encodeURIComponent(`Ciao Julian, vorrei informazioni per prenotare ${member.name}`);
  const whatsappUrl = `https://wa.me/${CONTACT_WHATSAPP}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-transparent pt-32 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Navigation Breadcrumb */}
        <div className="profile-content mb-12">
          <Link 
            href="/chi-siamo" 
            suppressHydrationWarning
            className="group inline-flex items-center gap-2 text-zinc-500 hover:text-white transition-colors duration-300 font-sans uppercase tracking-widest text-xs"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform duration-300" />
            Torna al Team
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Column: Image Centerpiece */}
          <div className="lg:col-span-5 profile-content">
            <div className="relative aspect-4/5 overflow-hidden border border-white/15 group bg-black-elevated flex items-center justify-center">
              {!imageError && member.imageUrl ? (
                <Image
                  src={member.imageUrl}
                  alt={member.name}
                  fill
                  priority
                  onError={() => setImageError(true)}
                  className={`object-cover transition duration-1000 
                    ${member.id === 'manuel' ? 'grayscale contrast-125' : 'md:grayscale'} 
                    hover:grayscale-0 hover:scale-105 hover:contrast-100`}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-black-elevated w-full h-full">
                  <div className="w-20 h-20 rounded-full border border-accent-gold/20 flex items-center justify-center mb-4">
                    <span className="font-serif text-3xl text-accent-gold">{member.name[0]}</span>
                  </div>
                  <span className="font-serif text-xl text-white/50">{member.name}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-8">
              {/* Header */}
              <div className="profile-content">
                <p className="text-accent-gold text-xs uppercase tracking-[.2em] mb-5">Il team · Black Bulls Lab</p>
                <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[.95] text-white">
                  {member.name}
                </h1>
                <p className="font-syne text-sm md:text-base font-bold text-accent-gold uppercase tracking-[.12em] mt-5">
                  {member.role}
                </p>
              </div>

              {/* Bio Section */}
              <div className="profile-content space-y-6">
                <div className="flex items-center gap-2 text-white/40 uppercase tracking-widest text-xs font-bold">
                  <BookOpen size={14} className="text-accent-gold" />
                  <span>Biografia</span>
                </div>
                <div className="font-sans text-lg md:text-xl text-zinc-300 space-y-6 leading-relaxed font-light max-w-2xl">
                  {member.fullBio ? (
                    member.fullBio.split('\n\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))
                  ) : (
                    <p>{member.bio}</p>
                  )}
                </div>
              </div>

              {/* Specific Skills & Training - Premium Blocks */}
              {(member.qualifiche || member.formazione) && (
                <div className="profile-content grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  {/* Qualifiche */}
                  {member.qualifiche && member.qualifiche.length > 0 && (
                    <div className="border border-white/15 p-6 md:p-8">
                      <div className="flex items-center gap-2 text-accent-gold uppercase tracking-widest text-xs font-bold mb-6">
                        <Award size={16} />
                        <span>Skill & Qualifiche</span>
                      </div>
                      <ul className="space-y-4">
                        {member.qualifiche.map((q, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent-gold shadow-[0_0_8px_rgba(200,169,107,0.6)] shrink-0" />
                            <span className="font-sans text-zinc-300 text-sm tracking-wide uppercase">{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Formazione */}
                  {member.formazione && member.formazione.length > 0 && (
                    <div className="border border-white/15 p-6 md:p-8">
                      <div className="flex items-center gap-2 text-accent-gold uppercase tracking-widest text-xs font-bold mb-6">
                        <Star size={16} />
                        <span>Formazione</span>
                      </div>
                      <ul className="space-y-3">
                        {member.formazione.map((f, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent-gold/40 mt-1.5 shrink-0" />
                            <span className="font-sans text-zinc-400 text-sm leading-relaxed">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="profile-content pt-10 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 bg-accent-gold text-black-pure px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Prenota per il tuo evento <ArrowRight size={16} aria-hidden="true" />
                </a>

                {member.socialUrl && (
                  <a
                    href={member.socialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/40 text-white px-7 py-4 font-syne text-xs font-bold uppercase tracking-[.12em] hover:border-accent-gold hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                  >
                    <Instagram size={16} aria-hidden="true" /> Segui su Instagram
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
