import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PreFooterCTA } from "@/components/layout/PreFooterCTA";
import { SITE_URL } from "@/lib/constants";
import { MDXComponentsProps } from "@/types/mdx";
import { buildArticleSchema } from "@/lib/schemas";
import { toOgImage } from "@/lib/metadata";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return {};

  const metaTitle = post.seoTitle ?? post.title;
  const url = `${SITE_URL}/blog/${slug}`;

  return {
    title: metaTitle,
    alternates: { canonical: url },
    description: post.description,
    openGraph: {
      type: "article",
      title: `${metaTitle} | Black Bulls Lab`,
      description: post.description,
      url,
      publishedTime: post.date,
      ...(post.dateModified ? { modifiedTime: post.dateModified } : {}),
      authors: [post.author],
      images: [{ ...toOgImage(post.coverImage), alt: post.title }],
    },
  };
}

const components = {
  h2: (props: MDXComponentsProps['heading']) => (
    <h2
      className="font-serif break-words text-3xl md:text-4xl leading-[1.05] text-white max-w-[680px] mx-auto mt-16 mb-8 border-b border-white/10 pb-4"
      {...props}
    />
  ),
  h3: (props: MDXComponentsProps['heading']) => (
    <h3
      className="font-serif text-2xl md:text-3xl leading-tight text-accent-gold max-w-[680px] mx-auto mt-12 mb-6"
      {...props}
    />
  ),
  p: (props: MDXComponentsProps['paragraph']) => (
    <p
      className="font-sans text-[17px] text-zinc-300 font-light leading-[1.8] max-w-[680px] mx-auto mb-8"
      {...props}
    />
  ),
  a: (props: MDXComponentsProps['anchor']) => (
    <a
      className="text-accent-gold hover:text-white underline underline-offset-4 transition-colors font-medium"
      {...props}
    />
  ),
  blockquote: (props: MDXComponentsProps['blockquote']) => (
    <blockquote
      className="max-w-[680px] mx-auto border-l-4 border-accent-gold bg-zinc-900/50 p-8 my-12 italic text-xl text-zinc-200 font-serif"
      {...props}
    />
  ),
  strong: (props: MDXComponentsProps['strong']) => (
    <strong className="font-semibold text-white" {...props} />
  ),
  ul: (props: MDXComponentsProps['list']) => (
    <ul
      className="max-w-[680px] mx-auto list-disc list-outside pl-5 mb-8 space-y-4 text-zinc-300 font-light"
      {...props}
    />
  ),
  ol: (props: MDXComponentsProps['list']) => (
    <ol
      className="max-w-[680px] mx-auto list-decimal list-outside pl-5 mb-8 space-y-4 text-zinc-300 font-light"
      {...props}
    />
  ),
  li: (props: MDXComponentsProps['listItem']) => (
    <li className="leading-relaxed" {...props} />
  ),
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Related posts logic
  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  const categoryStyles = {
    seo: "bg-accent-gold/10 text-accent-gold border-accent-gold/20",
    eventi: "bg-zinc-800/10 text-zinc-400 border-zinc-800/20",
    team: "bg-white/5 text-white/70 border-white/10",
  };

  const categoryLabels = {
    seo: "Idee & Torino",
    eventi: "I Nostri Format",
    team: "Il Team",
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat("it-IT", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(dateString));
  };

  return (
    <article className="min-h-screen bg-black-pure pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: buildArticleSchema({
            title: post.title,
            description: post.description,
            author: post.author,
            publishDate: post.date,
            modifiedDate: post.dateModified,
            image: post.coverImage,
            url: `${SITE_URL}/blog/${post.slug}`,
          }),
        }}
      />
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-12">
          <Link href="/" className="hover:text-accent-gold transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-accent-gold transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-zinc-300 truncate max-w-[200px] md:max-w-none">
            {post.title}
          </span>
        </nav>

        {/* Header Header */}
        <header className="max-w-4xl mx-auto text-center space-y-8 mb-16">
          <div
            className={cn(
              "inline-block px-4 py-1 border text-[10px] uppercase font-bold tracking-[0.2em]",
              categoryStyles[post.category as keyof typeof categoryStyles] ||
                categoryStyles.seo
            )}
          >
            {categoryLabels[post.category as keyof typeof categoryLabels] ||
              post.category}
          </div>

          <h1 className="font-serif break-words text-4xl md:text-6xl lg:text-7xl leading-[.95] text-white">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px] text-zinc-400 uppercase tracking-widest font-bold">
            <div className="flex items-center gap-2">
              <User size={14} className="text-accent-gold/50" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-accent-gold/50" />
              <span>{formatDate(post.date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-accent-gold/50" />
              <span>{post.readingTime}</span>
            </div>
          </div>
        </header>

        {/* Author Byline Section */}
        {post.author.toLowerCase() === "julian halili" && (
          <div className="max-w-2xl mx-auto mb-16 p-6 border border-white/15 bg-black-elevated/25 flex flex-col sm:flex-row items-center gap-6 text-left">
            <div className="w-16 h-16 rounded-full border border-accent-gold/20 flex items-center justify-center bg-accent-gold/5 shrink-0">
              <span className="font-serif text-lg text-accent-gold">JH</span>
            </div>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                <span className="font-syne font-bold uppercase text-white tracking-wider text-sm">Julian Halili</span>
                <span className="text-[9px] text-accent-gold uppercase font-bold tracking-widest bg-accent-gold/5 px-2 py-0.5 border border-accent-gold/20 self-start sm:self-auto">Founder, BBL</span>
              </div>
              <p className="font-inter text-xs text-zinc-400 leading-relaxed">
                Julian Halili è il fondatore di Black Bulls Lab: progetta i format dal vivo del laboratorio e ne segue l&apos;organizzazione a Torino.
              </p>
              <a 
                href="https://instagram.com/blackbullslab" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block font-syne text-[10px] text-accent-gold uppercase tracking-widest hover:text-white transition-colors mt-1"
              >
                Segui su Instagram →
              </a>
              <Link href="/team/julian" className="ml-4 inline-block font-syne text-[10px] text-accent-gold uppercase tracking-widest hover:text-white transition-colors mt-1">
                Profilo →
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Cover Image */}
      <div className="w-full aspect-video relative mb-20 overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover grayscale hover:grayscale-0 transition duration-1000"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
      </div>

      {/* Content Body */}
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="max-w-none">
          <MDXRemote source={post.content} components={components} />
        </div>
      </div>

      {/* Footer / Related Items */}
      <footer className="max-w-7xl mx-auto px-6">
        <div className="h-px w-full bg-white/5 mb-20" />

        {relatedPosts.length > 0 && (
          <section className="space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.05] text-white">
                Articoli Correlati
              </h2>
              <Link
                href="/blog"
                className="group flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-widest font-bold hover:text-accent-gold transition-colors"
              >
                Vedi tutti <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="group block space-y-6"
                >
                  <div className="relative aspect-video overflow-hidden border border-white/15 transition duration-500 group-hover:border-accent-gold/30">
                    <Image
                      src={rp.coverImage}
                      alt={rp.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl leading-tight text-white group-hover:text-accent-gold transition-colors">
                      {rp.title}
                    </h3>
                    <p className="font-sans text-sm text-zinc-400 line-clamp-2">
                      {rp.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </footer>

      <div className="mt-32">
        <PreFooterCTA />
      </div>
    </article>
  );
}
