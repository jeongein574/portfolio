import type { Metadata } from "next";
import { groups, about } from "@/content";
import { Roles } from "@/components/Roles";

export const metadata: Metadata = { title: "Carnegie Mellon | Ein Jeong" };

export default function CmuPage() {
  const campus = groups.find((g) => g.id === "campus")!;
  return (
    <main className="page pad">
      <h1 className="statement page-title">
        Carnegie Mellon. <span className="grey">{about.education.degree}, {about.education.when}. Outside class, this is where I learned to lead teams and ship things with other people.</span>
      </h1>
      <section className="page-group" aria-labelledby="campus-h">
        <h2 id="campus-h" className="group-h">Campus</h2>
        <Roles roles={campus.roles} open />
      </section>
      <section className="page-group" aria-labelledby="courses-h">
        <h2 id="courses-h" className="group-h">Courses</h2>
        <p className="page-body">{about.education.courses}.</p>
      </section>
      <section className="page-group" aria-labelledby="honors-h">
        <h2 id="honors-h" className="group-h">Honors</h2>
        {about.honors.map((h) => (
          <p key={h.name} className="page-body">{h.name}. <span className="grey">{h.note}</span></p>
        ))}
      </section>
    </main>
  );
}
