import { Metadata } from "next";
import { teamMembers } from "@/lib/teamData";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/constants";
import { TeamMemberClient } from "./TeamMemberClient";

interface TeamMemberPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return teamMembers.map((member) => ({
    id: member.id,
  }));
}

export async function generateMetadata({
  params,
}: TeamMemberPageProps): Promise<Metadata> {
  const { id } = await params;
  const member = teamMembers.find((m) => m.id === id);

  if (!member) return {};

  const url = `${SITE_URL}/team/${member.id}`;
  const description = member.seoDescription ?? truncateAtWord(member.bio, 155);

  return {
    title: member.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${member.name}, ${member.role} | Black Bulls Lab`,
      description,
      url,
      type: "profile",
      images: member.imageUrl
        ? [{ url: member.imageUrl, alt: member.name }]
        : [{ url: "/images/og/serata-envy.webp", width: 1200, height: 630, alt: "Black Bulls Lab" }],
    },
  };
}

/** Tronca a fine parola, senza spezzare l'ultima, e aggiunge i puntini solo se serve. */
function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:]+$/, "")}…`;
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { id } = await params;
  const member = teamMembers.find((m) => m.id === id);

  if (!member) {
    notFound();
  }

  const url = `${SITE_URL}/team/${member.id}`;
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    url,
    ...(member.imageUrl ? { image: `${SITE_URL}${member.imageUrl}` } : {}),
    ...(member.socialUrl ? { sameAs: [member.socialUrl] } : {}),
    worksFor: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Black Bulls Lab", url: SITE_URL },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <TeamMemberClient member={member} />
    </>
  );
}
