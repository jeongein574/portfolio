import type { Role } from "@/content";

export function Roles({ roles, open = false }: { roles: Role[]; open?: boolean }) {
  return (
    <ol className="roles">
      {roles.map((r) => (
        <li key={r.org + r.when}>
          <details open={open}>
            <summary>
              <span className={`when ${r.upcoming ? "upcoming" : ""}`}>{r.when}</span>
              <span className="role">
                <span className="title">{r.title}</span>
                <span className="org">{r.org}</span>
              </span>
              <span className="place">{r.place}</span>
              <span className="toggle" aria-hidden="true" />
            </summary>
            <div className="role-body">
              <ul>
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {(r.orgHref || r.link) && (
                <p className="role-links">
                  {r.orgHref && (
                    <a href={r.orgHref} target="_blank" rel="noreferrer">
                      {r.org} website
                    </a>
                  )}
                  {r.link && <a href={r.link.href}>{r.link.label}</a>}
                </p>
              )}
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
