import { Search, Sparkles, BookMarked, Users2, BarChart3, GitBranch } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { FeatureCard } from "./feature-card";

const features = [
  {
    icon: Search,
    title: "Repository discovery",
    description:
      "Search and filter across public GitHub repositories with instant, debounced results and smart language/topic filters.",
    span: "lg:col-span-2",
    accent: true,
  },
  {
    icon: Sparkles,
    title: "AI-generated insights",
    description: "Plain-language summaries of what a repo does, its architecture, and how active it really is.",
    span: "",
  },
  {
    icon: BookMarked,
    title: "One-click bookmarks",
    description: "Save repositories to a personal library you can revisit, tag, and organize by project.",
    span: "",
  },
  {
    icon: GitBranch,
    title: "Auto-generated docs",
    description: "Turn a sprawling README-less repo into structured documentation in minutes, not days.",
    span: "",
  },
  {
    icon: Users2,
    title: "Team collaboration",
    description: "Share findings, leave notes on repositories, and keep your whole team aligned on the stack.",
    span: "",
  },
  {
    icon: BarChart3,
    title: "Analytics & reports",
    description: "Track trends across the repos you follow — commit velocity, contributor health, and more.",
    span: "lg:col-span-2",
  },
] as const;

export function Features() {
  return (
    <Section id="product" divider>
      <Container>
        <SectionHeader
          eyebrow="Product"
          title="Everything a repo deserves, automatically"
          description="One workspace that discovers, reads, and organizes the code your team depends on — today's search and bookmarking, tomorrow's AI documentation."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              className={feature.span}
              accent={"accent" in feature ? feature.accent : false}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
