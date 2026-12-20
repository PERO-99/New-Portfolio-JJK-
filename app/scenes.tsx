import Image from "next/image";
import { profile, projects } from "./data";

const cast = ["geto", "toji", "mahito", "sukuna"];

const corridorCast = [
  { id: "gojo", z: 520, side: -1, color: "#398bff", bossIdx: -1 },
  { id: "geto", z: 1100, side: 0, color: "#8054f4", bossIdx: 0 },
  { id: "mei", z: 1680, side: 1, color: "#c084fc", bossIdx: -1 },
  { id: "toji", z: 2260, side: 0, color: "#4f9c92", bossIdx: 1 },
  { id: "nobara", z: 2840, side: -1, color: "#e13b5a", bossIdx: -1 },
  { id: "mahito", z: 3420, side: 0, color: "#8054f4", bossIdx: 2 },
  { id: "todo", z: 4000, side: 1, color: "#398bff", bossIdx: -1 },
  { id: "sukuna", z: 4580, side: 0, color: "#d71935", bossIdx: 3 },
  { id: "choso", z: 5080, side: -1, color: "#b52b49", bossIdx: -1 },
] as const;

export function Petals() {
  return (
    <div className="petals" aria-hidden>
      {Array.from({ length: 40 }, (_, i) => (
        <i
          key={i}
          style={{
            left: ((i * 43) % 101) + "%",
            top: ((i * 29) % 107) + "%",
            animationDelay: -i * 1.37 + "s",
            animationDuration: 6 + (i % 9) + "s",
            scale: 0.4 + (i % 6) * 0.18,
          }}
        />
      ))}
    </div>
  );
}

export function Opening() {
  const first = Array.from("Manjeet");
  const last = Array.from("Kumar");
  return (
    <section id="home">
      <div className="stage">
        <span className="void-clouds" aria-hidden="true" />
        <span className="void-ring" data-depth="14" aria-hidden="true" />
        <svg
          data-depth="10"
          aria-hidden="true"
          viewBox="0 0 1400 800"
          preserveAspectRatio="none"
        >
          <path
            d="M-10 295 Q86 129 347 345 T655 305 C723 -100 1472 114 1115 362 S933 35 1499 290"
            fill="none"
            stroke="#8054f4"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <path
            d="M-20 520 C220 700 292 256 409 420 S160 564 454 276 S923 449 1415 369"
            fill="none"
            stroke="#a855f7"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        </svg>
        <div className="copy">
          <h1 data-depth="18">
            <span>
              {first.map((c, idx) => (
                <span
                  key={idx}
                  className="hero-ch"
                  style={{ animationDelay: `${(-0.28 * idx).toFixed(2)}s` }}
                >
                  {c}
                </span>
              ))}
            </span>{" "}
            <span>
              {last.map((c, idx) => (
                <span
                  key={idx}
                  className="hero-ch"
                  style={{
                    animationDelay: `${(-0.28 * (idx + first.length)).toFixed(2)}s`,
                  }}
                >
                  {c}
                </span>
              ))}
            </span>
          </h1>
          <div className="meta">
            <small>{profile.title}</small>
            <small>{profile.highlights}</small>
          </div>
          <div className="base">
            <p>
              Computer Science
              <br />
              AI &amp; Machine Learning
            </p>
            <a className="cta" href="#work">
              Explore my work
            </a>
          </div>
        </div>
        {[
          "AI ENGINEERING　✦　FULL-STACK　✦　HACKATHONS　✦　",
          "THE SIX EYES　✦　無下限　✦　LIMITLESS　✦　",
        ].map((s) => (
          <div key={s} className="band" aria-hidden>
            {s.repeat(12)}
          </div>
        ))}
        <div className="hero-depth" data-depth="-18">
          <div className="hero-curtain">
            <div className="hero-curtain-in">
              <div className="hero-breathe">
                <Image
                  className="hero"
                  width={500}
                  height={500}
                  priority
                  unoptimized
                  src="/gojo.webp"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
        <span className="void-streaks" aria-hidden="true" />
        <aside>
          <a href="#origin">↓　Scroll to explore</a>
          <span>六眼　 /　 02</span>
        </aside>
      </div>
    </section>
  );
}

export function Passage() {
  const featured = projects
    .filter((p) => typeof p.corridorOrder === "number")
    .sort((a, b) => (a.corridorOrder ?? 0) - (b.corridorOrder ?? 0));

  return (
    <div className="passage" aria-hidden="true">
      <div className="lens">
        <div className="rail">
          {Array.from({ length: 9 }, (_, i) => (
            <div
              className="bay"
              key={i}
              style={{ transform: "translateZ(" + -i * 840 + "px)" }}
            >
              {["west", "east", "roof", "floor"].map((s) => (
                <div className={s} key={s} />
              ))}
              <i />
              <b />
            </div>
          ))}
          <div className="door">
            <div className="door-portal" />
            <div className="door-lintel" />
            <div className="door-leaf door-left" />
            <div className="door-leaf door-right" />
            <div className="door-heading">
              <em className="door-kicker">The doors open on</em>
              <span>
                Domain
                <br />
                Expansions
              </span>
            </div>
          </div>
        </div>
        <div className="corridor-cast" aria-hidden="true">
          {corridorCast.map((actor) => {
            const proj = actor.bossIdx >= 0 ? featured[actor.bossIdx] : null;
            return (
              <div
                key={actor.id}
                className={
                  actor.bossIdx >= 0
                    ? "corridor-char corridor-char--boss"
                    : "corridor-char corridor-char--flank"
                }
                data-z={actor.z}
                data-side={actor.side}
                style={{ "--aura": actor.color } as React.CSSProperties}
              >
                <div className="corridor-aura" />
                <Image
                  src={"/" + actor.id + ".webp"}
                  loading="eager"
                  width={380}
                  height={440}
                  sizes="(max-width:800px) 240px, 380px"
                  alt=""
                />
                {proj && (
                  <div className="corridor-plate">
                    <span>
                      0{actor.bossIdx + 1}　 /　 {cast[actor.bossIdx]}
                    </span>
                    <strong>{proj.shortTitle}</strong>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="caption">領域展開　/　Selected projects</div>
      </div>
    </div>
  );
}
