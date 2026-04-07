import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MemberDetailView } from "@/components/views/member-detail-view";
import { teamMembers } from "@/lib/mock-data";
import { buildMetadata } from "@/lib/metadata";

interface TeamMemberPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return teamMembers.map((member) => ({
    id: member.id,
  }));
}

export async function generateMetadata({
  params,
}: TeamMemberPageProps): Promise<Metadata> {
  const { id } = await params;
  const member = teamMembers.find((entry) => entry.id === id);

  if (!member) {
    return buildMetadata({
      title: "Teammate",
      description: "Pulse history and blocker context for a teammate in the PulseBoard demo.",
      path: `/team/${id}`,
    });
  }

  return buildMetadata({
    title: member.name,
    description: `${member.name}'s pulse history, wins, and blocker context in the PulseBoard demo workspace.`,
    path: `/team/${member.id}`,
  });
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { id } = await params;
  const member = teamMembers.find((entry) => entry.id === id);

  if (!member) {
    notFound();
  }

  return <MemberDetailView memberId={id} />;
}
