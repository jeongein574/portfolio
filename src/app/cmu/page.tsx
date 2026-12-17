import type { Metadata } from "next";
import Link from "next/link";
import { groups, about } from "@/content";
import { Roles } from "@/components/Roles";

export const metadata: Metadata = { title: "Carnegie Mellon | Ein Jeong" };

export default function CmuPage() {
  const campus = groups.find((g) => g.id === "campus")!;
  return (
    <main className="subpage wrap">
      <p className="back"><Link href="/">Back to the laptop</Link></p>
      <h1 className="sub-title">Carnegie Mellon</h1>
      <p className="sub-lead">
        {about.education.degree}, {about.education.when}. Outside class, this is where I learned to lead teams and ship things with other people.
      </p>
      <h2 className="h3">Campus</h2>
      <Roles roles={campus.roles} open />
      <h2 className="h3">Courses I’ve taken</h2>
      <p className="sub-body">{about.education.courses}.</p>
      <h2 className="h3">Honors</h2>
      {about.honors.map((h) => (
        <p key={h.name} className="sub-body">{h.name}: {h.note}</p>
      ))}
    </main>
  );
}
