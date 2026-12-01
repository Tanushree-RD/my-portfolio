import type { Metadata } from "next";
import ProjectsArchive from "../components/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A collection of things I've built — full-stack apps, experiments, and side quests.",
};

export default function ExperimentsPage() {
  return <ProjectsArchive />;
}
