import CopyEmail from "@/components/CopyEmail";
import Projects from "@/components/Projects";
import ThemeToggle from "@/components/ThemeToggle";
import { education, experience, profile, responsibilities, skills, stats } from "@/data/profile";

const nav = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="logo">Abhay<span>.</span></a>
          <nav aria-label="Primary">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="container hero">
          <div>
            <p className="eyebrow">{profile.role}</p>
            <h1>Hi, I’m <span className="gradient">{profile.name}</span></h1>
            <p className="lead">
              I build production-ready Android and iOS apps — from architecture and UI to payments, push
              notifications and store release.
            </p>
            <div className="actions">
              <a className="btn" href="#projects">View my work</a>
              <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

          <div className="phone" aria-hidden="true">
            <div className="notch" />
            <pre>
              <code>
                <b>const</b> developer = {"{"}{"\n"}
                {"  "}name: <i>&quot;Abhay&quot;</i>,{"\n"}
                {"  "}stack: [{"\n"}
                {"    "}<i>&quot;React Native&quot;</i>,{"\n"}
                {"    "}<i>&quot;TypeScript&quot;</i>,{"\n"}
                {"    "}<i>&quot;Redux&quot;</i>,{"\n"}
                {"    "}<i>&quot;Firebase&quot;</i>,{"\n"}
                {"  "}],{"\n"}
                {"  "}ships: [{"\n"}
                {"    "}<i>&quot;Android&quot;</i>,{"\n"}
                {"    "}<i>&quot;iOS&quot;</i>,{"\n"}
                {"  "}],{"\n"}
                {"}"};
              </code>
            </pre>
            <div className="toast">🚀 Build published</div>
          </div>
        </section>

        <section className="container stats" aria-label="Highlights">
          {stats.map((s) => (
            <div key={s.label} className="card">
              <strong className="gradient">{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </section>

        <section id="about" className="container section">
          <h2>About me</h2>
          <p className="lead wide">{profile.summary}</p>
          <div className="grid">
            {responsibilities.map((r) => (
              <article key={r.title} className="card">
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="container section">
          <h2>Skills</h2>
          <div className="grid skills">
            {skills.map((s) => (
              <article key={s.group} className="card">
                <h3>{s.group}</h3>
                <ul className="chips">{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="container section">
          <h2>Experience</h2>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company} className="card">
                <span className="tag">{job.period}</span>
                <h3>{job.role} <span className="muted">· {job.company}</span></h3>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="container section">
          <h2>Projects</h2>
          <Projects />
        </section>

        <section className="container section">
          <h2>Education</h2>
          <article className="card">
            <span className="tag">{education.period}</span>
            <h3>{education.school}</h3>
            <p>{education.degree} · {education.score}</p>
          </article>
        </section>

        <section id="contact" className="container section">
          <div className="card contact">
            <h2>Let’s build your next app</h2>
            <p>Have a role or a project in mind? I’d love to hear about it.</p>
            <div className="actions">
              <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail email={profile.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </span>
      </footer>
    </>
  );
}
