import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { RepoExplorer } from "@/features/repos/components";

export const metadata: Metadata = {
  title: "Repository Explorer",
  description: "Search and filter public GitHub repositories by name, description, topic, or language.",
};

export default function ReposPage() {
  return (
    <>
      <Navbar />
      <main>
        <Section className="pb-10 pt-12 sm:pt-16">
          <Container>
            <SectionHeader
              align="left"
              eyebrow="Repository Explorer"
              title="Search public GitHub repositories"
              description="Find repositories by name, description, or topic, then narrow by language. This is live data from GitHub's public API."
              className="max-w-none"
            />
          </Container>
        </Section>
        <Section className="pt-0">
          <Container>
            <RepoExplorer />
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
