import { Petals } from "./scenes";
import { Opening, Passage } from "./scenes";
import Image from "next/image";
import { Engine, Skills } from "./interactive";
import { projects, records, github, links } from "./data";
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
            name: "Manjeet Kumar",
            jobTitle: "AI & Full-Stack Developer",
            url: "https://manjeet.live",
            sameAs: links.slice(0, 3).map((x) => x[1]),
          }),
        }}
      />
      <main>
        <Opening />
        <section id="origin">
          <Petals />
          <div>
            <small>03　/　起源</small>
            <h2>Origin</h2>
            <Image
              className="watcher"
              src="/mei.webp"
              alt=""
              width={750}
              height={1094}
              unoptimized
            />
            <p>
              I’m Manjeet, a computer science student at Rungta International
              Skills University. I build AI applications for everyday problems,
              from finding government services to understanding carbon
              emissions.
            </p>
            <p>
              Hackathons are where I learn to turn an idea into a working
              prototype with a team.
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
            {projects.map(([name, id], i) => (
              <a key={id} href={"#" + id}>
                0{i + 1}　{name}
              </a>
            ))}
          </div>
          {projects.map(([name, id, desc, stack, repo], i) => (
            <article id={id} key={id}>
              <div>
                <small>Domain　/　0{i + 1}</small>
                <h3>{name}</h3>
                <p>{desc}</p>
                <div className="tools">{stack}</div>
                {repo && (
                  <div className="links">
                    <a href={github + "/" + repo}>Source ↗</a>
                    <a href={"https://" + id + ".vercel.app"}>Live demo ↗</a>
                  </div>
                )}
              </div>
              <figure>
                <Image
                  width={1280}
                  height={720}
                  sizes="(max-width:800px) 90vw, 52vw"
                  src={"/" + id + ".jpg"}
                  alt={name + (repo ? " live interface" : " project cover")}
                />
                <figcaption>
                  {repo ? "Live site capture" : "Portfolio artwork"}
                </figcaption>
              </figure>
            </article>
          ))}
          <a className="links" href={github}>
            Browse GitHub profile ↗
          </a>
        </section>
        <section id="records">
          <small>06　 /　 Milestones</small>
          <h2>Battles &amp; Records</h2>
          {records.map(([date, name, note]) => (
            <div key={name} className="record">
              <h3>{date}</h3>
              <div>
                <strong>{name}</strong>
                <p>{note}</p>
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
          <small>07　 /　 Allies</small>
          <h2>
            Where I<br />
            collaborate
          </h2>
          <p>
            I take part in developer challenges and hackathons through these
            communities.
          </p>
          <div className="strip">
            Devfolio　✦　Hack2Skill　✦　Kaggle　✦　MLH
          </div>
        </section>
        <section id="contact" className="world text-center items-center">
          <div className="void-finale-bg" aria-hidden="true" />
          <div className="void-finale-orb" aria-hidden="true" />
          <div className="void-finale-rings" aria-hidden="true" />
          <Petals />
          <small>08　 /　 無量空処　 •　 Unlimited Void</small>
          <h2>
            Let’s build
            <br />
            beyond the limits.
          </h2>
          <a className="email" href="mailto:manjeetk7979@gmail.com">
            manjeetk7979@gmail.com
          </a>
          <div className="links justify-center">
            {links.map(([label, url]) => (
              <a key={url} href={url}>
                {label} ↗
              </a>
            ))}
          </div>
          <a className="cta" href="#home">
            Back to top ↑
          </a>
        </section>
      </main>
    </>
  );
}
