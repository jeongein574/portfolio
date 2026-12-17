import type { Metadata } from "next";
import { groups } from "@/content";
import { Roles } from "@/components/Roles";

export const metadata: Metadata = { title: "Research | Ein Jeong" };

export default function ResearchPage() {
  const research = groups.find((g) => g.id === "research")!;
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Research. <span className="grey">Three labs, one question: how do language models fail, and what can we learn or control about them? I started by attacking models with jailbreaks and backdoors, and now work on eliciting and steering them.</span>
      </h1>
      <Roles roles={research.roles} open />
    </main>
  );
}
