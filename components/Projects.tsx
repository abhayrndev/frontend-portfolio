"use client";

import { useState } from "react";
import { projects } from "@/data/profile";

const filters = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={f === active} onClick={() => setActive(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="grid projects">
        {visible.map((p) => (
          <article key={p.name} className="card project">
            <div className="project-top">
              <span className="app-icon" aria-hidden="true">{p.name[0]}</span>
              <span className="tag">{p.category}</span>
            </div>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <ul className="chips">
              {p.stack.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
