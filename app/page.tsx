import type { Metadata } from "next";
import PicnicExperience from "./components/picnic/PicnicExperience";

export const metadata: Metadata = {
  title: "Tanushree RD — a picnic portfolio",
  description:
    "Come sit on the blanket. Projects, field notes, and a few postage stamps from Tanushree RD — CS undergrad, builder, and curious human.",
};

export default function Home() {
  return <PicnicExperience />;
}
