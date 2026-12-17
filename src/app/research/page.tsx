import type { Metadata } from "next";
import Link from "next/link";
import { groups } from "@/content";
import { Roles } from "@/components/Roles";

export const metadata: Metadata = { title: "Research | Ein Jeong" };

export default function ResearchPage() {
  const research = groups.find((g) => g.id === "research")!;
  return (
    <main className="subpage wrap">
      <p className="back"><Link href="/">Back to the laptop</Link></p>
      <h1 className="sub-title">Research</h1>
      <p className="sub-lead">
        Three labs, one question: how do language models fail, and what can we learn or control about them? I started by attacking models with jailbreaks and backdoors, and now work on eliciting and steering them.
      </p>
      <Roles roles={research.roles} open />
    </main>
  );
}
