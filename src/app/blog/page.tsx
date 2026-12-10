import React from "react";
import { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogList } from "./BlogList";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";

export const metadata: Metadata = {
  title: "Blog | Idee e Storie dal Laboratorio",
  description:
    "Idee per serate a Torino, dietro le quinte dei format Black Bulls Lab e storie del team: cene interattive, eventi aziendali e spettacoli dal vivo.",
  openGraph: {
    title: "Blog | Idee e Storie dal Laboratorio | Black Bulls Lab",
    description: "Idee per serate a Torino e dietro le quinte dei format Black Bulls Lab.",
    url: "https://blackbullslab.it/blog",
    images: [{ url: "/images/og/serata-envy.webp", width: 1200, height: 630, alt: "Blog | Black Bulls Lab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Idee e Storie dal Laboratorio | Black Bulls Lab",
    description: "Idee, storie e appunti dal laboratorio di Black Bulls Lab a Torino.",
    images: ["/images/og/serata-envy.webp"],
  },
  alternates: { canonical: "https://blackbullslab.it/blog" },
};

export default async function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-black-pure pb-20">
      {/* Hero Section */}
      <section className="border-b border-white/10 mb-14 md:mb-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-14 md:pt-40 md:pb-20">
          <p className="text-accent-gold text-xs uppercase tracking-[.2em] mb-5">I nostri appunti</p>
          <h1 className="font-serif max-w-5xl text-4xl md:text-6xl lg:text-7xl leading-[.95]">
            Dal <span className="text-accent-gold italic">laboratorio.</span>
          </h1>
          <p className="max-w-2xl text-lg text-zinc-200 leading-relaxed mt-6">
            Idee per serate a Torino, dietro le quinte dei format e storie del team.
          </p>
        </div>
      </section>

      {/* Blog List & Filters */}
      <section className="px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <BlogList posts={posts} />
        </div>
      </section>

      {/* Pre-footer CTA */}
      <div className="mt-32">
        <PreFooterCTA />
      </div>
    </div>
  );
}
