import type { Metadata } from "next";
import { groups } from "@/content";
import { Roles } from "@/components/Roles";

export const metadata: Metadata = { title: "Experience | Ein Jeong" };

export default function ExperiencePage() {
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Experience. <span className="grey">Security consulting, AI research and product operations, plus what I learned running teams at CMU.</span>
      </h1>
      {groups.map((g) => (
        <section key={g.id} className="page-group" aria-labelledby={`${g.id}-h`}>
          <h2 id={`${g.id}-h`} className="group-h">{g.heading}</h2>
          <Roles roles={g.roles} />
        </section>
      ))}
    </main>
  );
}
