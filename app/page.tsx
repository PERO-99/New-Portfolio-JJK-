import Image from "next/image";
import { Opening, Passage, Petals } from "./scenes";
import { Engine, Skills } from "./interactive";
import {
  certifications,
  github,
  links,
  profile,
  projects,
  records,
  resumeDownloadName,
  resumePath,
  type Project,
} from "./data";

function ProjectActions({ project }: { project: Project }) {
  const hasLinks = Boolean(project.liveDemo || project.github);
  return (
    <div className="links">
      {project.liveDemo && (
        <a
          href={project.liveDemo}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.liveLabel ?? "Live Demo"} ↗
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer">
          GitHub ↗
        </a>
      )}
      {!hasLinks && <a href={"#" + project.id + "-details"}>View Details</a>}
    </div>
  );
}

function ProjectSpecs({ project }: { project: Project }) {
  return (
    <details id={project.id + "-details"} className="tech-details">
      <summary>Technical Breakdown &amp; Architecture</summary>
      <div className="details-body">
        {project.problem && (
          <p>
            <strong>Problem:</strong> {project.problem}
          </p>
        )}
        {project.solution && (
          <p>
            <strong>Solution:</strong> {project.solution}
          </p>
        )}
        {project.contribution && (
          <p>
            <strong>Contribution:</strong> {project.contribution}
          </p>
        )}
        {project.features.length > 0 && (
          <ul>
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

export default function Home() {
  const featuredProjects = projects.filter((p) => p.group === "featured");
  const advancedProjects = projects.filter((p) => p.group === "advanced");
  const additionalProjects = projects.filter((p) => p.group === "additional");

  return (
    <>
      <Engine />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.title,
            description: profile.tagline,
            url: "https://manjeet.live",
            email: profile.email,
            telephone: profile.phone,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Ranchi",
              addressRegion: "Jharkhand",
              addressCountry: "IN",
            },
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: profile.university,
            },
            knowsAbout: [
              "Artificial Intelligence",
              "Agentic AI",
              "Multi-Agent Systems",
              "Generative AI",
              "Machine Learning",
              "Computer Vision",
              "Full-Stack Web Development",
              "Next.js",
              "Python",
            ],
            award: [
              "PromptWars 2026 Campus Winner",
              "PromptWars 2025 Campus Winner",
              "Hack2Skill Competition Winner",
              "First Place — Tata Steel Science Project Competition",
            ],
            sameAs: links.slice(0, 3).map((x) => x[1]),
          }),
        }}
      />
      <main>
        <Opening />
        <section id="origin">
          <Petals />
          <div>
            <small>03　/　起源 · {profile.location}</small>
            <h2>Origin</h2>
            <Image
              className="watcher"
              src="/mei.webp"
              alt="Mei Mei decorative illustration"
              width={750}
              height={1094}
              unoptimized
            />
            <p>
              I’m Manjeet Kumar, a Computer Science Engineering student
              specializing in Artificial Intelligence and Machine Learning at
              Rungta International Skills University. I build autonomous AI
              agents, multi-agent systems and full-stack applications that
              address challenges in disaster management, web intelligence,
              cybersecurity and digital accessibility.
            </p>
            <p>
              My work includes SETU, a multi-agent disaster management platform,
              and ARACHNE 2.0, an adaptive web intelligence system designed to
              discover, develop and reuse new data extraction capabilities.
              Winning two campus PromptWars competitions and a Hack2Skill
              competition has strengthened my ability to turn ideas into working
              intelligent systems that reason, adapt and execute meaningful
              tasks.
            </p>
          </div>
        </section>
        <Skills />
        <Passage />
        <section id="work">
          <small>05　 /　 領域展開　 •　 13 Curated Projects</small>
          <h2>
            Domain
            <br />
            Expansions
          </h2>
          <div className="links">
            {projects.map((p, i) => (
              <a key={p.id} href={"#" + p.id}>
                {String(i + 1).padStart(2, "0")}　{p.shortTitle}
              </a>
            ))}
          </div>

          <div className="group-label">Featured Flagship Systems (01–04)</div>
          {featuredProjects.map((p, i) => (
            <article
              id={p.id}
              key={p.id}
              style={{ "--domain": p.accent } as React.CSSProperties}
            >
              <div>
                <small>
                  Domain　/　0{i + 1} · {p.category}
                </small>
                <h3>{p.shortTitle}</h3>
                <p className="project-subtitle">{p.title}</p>
                {p.achievement && (
                  <div className="project-badge">{p.achievement}</div>
                )}
                <p>{p.description}</p>
                <div className="tools">{p.technologies.join(" · ")}</div>
                <ProjectSpecs project={p} />
                <ProjectActions project={p} />
              </div>
              <figure>
                {p.screenshot && (
                  <Image
                    width={1280}
                    height={720}
                    sizes="(max-width:800px) 90vw, 52vw"
                    src={p.screenshot}
                    alt={`${p.shortTitle} — ${p.subtitle} interface screenshot`}
                  />
                )}
                <figcaption>
                  {p.liveDemo
                    ? "Verified live deployment screenshot"
                    : "Verified application interface"}
                </figcaption>
              </figure>
            </article>
          ))}

          <div className="archive-group">
            <div className="group-label">Advanced AI Systems (05–09)</div>
            <div className="archive-grid">
              {advancedProjects.map((p, i) => (
                <div
                  id={p.id}
                  key={p.id}
                  className="archive-card"
                  style={{ "--domain": p.accent } as React.CSSProperties}
                >
                  {p.screenshot && (
                    <figure className="archive-shot">
                      <Image
                        width={1280}
                        height={720}
                        sizes="(max-width:800px) 90vw, 40vw"
                        src={p.screenshot}
                        alt={`${p.shortTitle} — ${p.subtitle} interface screenshot`}
                      />
                    </figure>
                  )}
                  <small>
                    0{i + 5} · {p.category}
                  </small>
                  <h4>{p.title}</h4>
                  {p.achievement && (
                    <div className="project-badge">{p.achievement}</div>
                  )}
                  <p>{p.description}</p>
                  <div className="tools">{p.technologies.join(" · ")}</div>
                  <ProjectSpecs project={p} />
                  <ProjectActions project={p} />
                </div>
              ))}
            </div>
          </div>

          <div className="archive-group">
            <div className="group-label">Additional Applications (10–13)</div>
            <div className="archive-grid">
              {additionalProjects.map((p, i) => (
                <div
                  id={p.id}
                  key={p.id}
                  className="archive-card"
                  style={{ "--domain": p.accent } as React.CSSProperties}
                >
                  {p.screenshot && (
                    <figure className="archive-shot">
                      <Image
                        width={1280}
                        height={720}
                        sizes="(max-width:800px) 90vw, 40vw"
                        src={p.screenshot}
                        alt={`${p.shortTitle} — ${p.subtitle} interface screenshot`}
                      />
                    </figure>
                  )}
                  <small>
                    {i + 10} · {p.category}
                  </small>
                  <h4>{p.title}</h4>
                  {p.achievement && (
                    <div className="project-badge">{p.achievement}</div>
                  )}
                  <p>{p.description}</p>
                  <div className="tools">{p.technologies.join(" · ")}</div>
                  <ProjectSpecs project={p} />
                  <ProjectActions project={p} />
                </div>
              ))}
            </div>
          </div>

          <div className="links">
            <a href={github} target="_blank" rel="noopener noreferrer">
              Explore all repositories on GitHub ↗
            </a>
            <a href={resumePath} target="_blank" rel="noopener noreferrer">
              View Updated Resume (PDF) ↗
            </a>
          </div>
        </section>

        <section id="records">
          <small>06　 /　 Victories, Rankings &amp; Education</small>
          <h2>Battles &amp; Records</h2>
          {records.map((r) => (
            <div key={r.name} className="record" data-tier={r.tier}>
              <h3>{r.date}</h3>
              <div>
                <strong>{r.name}</strong>
                <p>{r.note}</p>
              </div>
            </div>
          ))}

          <div className="cert-section">
            <small>Verified Credentials &amp; Challenge Certificates</small>
            <div className="cert-grid">
              {certifications.map((c) => (
                <div key={c.title} className="cert-item">
                  <strong>{c.title}</strong>
                  <span>
                    {c.issuer}
                    {c.date ? ` · ${c.date}` : ""}
                    {c.credentialId ? ` · ID: ${c.credentialId}` : ""}
                  </span>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer">
                      Verify Credential ↗
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="allies">
          <Petals />
          <div className="squad" aria-hidden>
            {["choso", "todo", "nobara"].map((name) => (
              <Image
                key={name}
                src={"/" + name + ".webp"}
                alt=""
                width={410}
                height={800}
                unoptimized
              />
            ))}
          </div>
          <small>07　 /　 Allies &amp; Communities</small>
          <h2>
            Where I<br />
            collaborate
          </h2>
          <p>
            I participate in competitive hackathons, developer builder days, and
            technical workshops across Hack2Skill, Devfolio, Kaggle, MLH, Coding
            Ninjas, GitHub Dev Days, Google Developer Events, and university
            hackathons.
          </p>
          <div className="strip">
            Hack2Skill　✦　Devfolio　✦　Kaggle　✦　MLH　✦　Coding Ninjas　✦　GitHub Dev Days
          </div>
        </section>

        <section id="contact" className="world text-center items-center">
          <div className="void-finale-bg" aria-hidden="true" />
          <div className="void-finale-orb" aria-hidden="true" />
          <div className="void-finale-rings" aria-hidden="true" />
          <Petals />
          <small>
            08　 /　 無量空処　 •　 Unlimited Void · {profile.location}
          </small>
          <h2>
            Let’s build
            <br />
            beyond the limits.
          </h2>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="links justify-center">
            {links.map(([label, url]) => (
              <a
                key={url}
                href={url}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {label} ↗
              </a>
            ))}
            <a href={resumePath} target="_blank" rel="noopener noreferrer">
              View Resume ↗
            </a>
            <a href={resumePath} download={resumeDownloadName}>
              Download Resume ↓
            </a>
          </div>
          <a className="cta" href="#home">
            Back to top ↑
          </a>
        </section>
      </main>
    </>
  );
}
