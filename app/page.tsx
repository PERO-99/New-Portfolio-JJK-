import Image from "next/image";
import { Opening, Passage, Petals } from "./scenes";
import { Engine, Skills } from "./interactive";
import {
  github,
  links,
  profile,
  projects,
  records,
  resumeDownloadName,
  resumePath,
} from "./data";

export default function Home() {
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
              agents, multi-agent systems and full-stack applications for
              disaster management, web intelligence, cybersecurity and digital
              accessibility.
            </p>
            <p>
              My work includes SETU, a multi-agent disaster management platform,
              and ARACHNE 2.0, an adaptive web intelligence system. Winning two
              campus PromptWars competitions and a Hack2Skill competition has
              sharpened how I turn ideas into intelligent systems that reason
              and execute under pressure.
            </p>
          </div>
        </section>
        <Skills />
        <Passage />
        <section id="work">
          <small>05　 /　 領域展開　 •　 Project index</small>
          <h2>
            Domain
            <br />
            Expansions
          </h2>
          <div className="links">
            {projects.map((p, i) => (
              <a key={p.id} href={"#" + p.id}>
                0{i + 1}　{p.shortTitle}
              </a>
            ))}
          </div>

          {projects.map((p, i) => (
            <article
              id={p.id}
              key={p.id}
              style={{ "--domain": p.accent } as React.CSSProperties}
            >
              <div>
                <small>
                  Domain　/　0{i + 1} · {p.category}
                </small>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="tools">{p.technologies.join(" · ")}</div>
                {(p.liveDemo || p.github) && (
                  <div className="links">
                    {p.liveDemo && (
                      <a
                        href={p.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live demo ↗
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
              <figure>
                <div className="frame">
                  <Image
                    width={1280}
                    height={720}
                    sizes="(max-width:800px) 90vw, 52vw"
                    src={p.screenshot}
                    alt={`${p.title} — ${p.subtitle} interface`}
                  />
                </div>
                <figcaption>
                  {p.liveDemo
                    ? "Live deployment capture"
                    : "Application interface"}
                </figcaption>
              </figure>
            </article>
          ))}

          <div className="links">
            <a href={github} target="_blank" rel="noopener noreferrer">
              Browse all repositories on GitHub ↗
            </a>
            <a href={resumePath} target="_blank" rel="noopener noreferrer">
              View Resume (PDF) ↗
            </a>
          </div>
        </section>

        <section id="records">
          <small>06　 /　 Victories, Rankings &amp; Credentials</small>
          <h2>Battles &amp; Records</h2>
          {records.map((r) => (
            <div key={r.name} className="record">
              <h3>{r.date}</h3>
              <div>
                <strong>{r.name}</strong>
                <p>{r.note}</p>
                {r.links && (
                  <div className="links">
                    {r.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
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
