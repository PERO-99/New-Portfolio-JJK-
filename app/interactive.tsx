"use client";
import { Crow } from "./Crow";
import { Petals } from "./scenes";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { chapters, resumePath, skills } from "./data";
export function Skills() {
  const [i, set] = useState(0);
  const [, title, stack, , color] = skills[i];
  function select(n: number) {
    set(n);
    window.dispatchEvent(new CustomEvent("skill-change", { detail: n }));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo(
        ".skillText",
        { opacity: 0.35, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          overwrite: true,
          stagger: 0.05,
        },
      );
  }
  return (
    <section
      id="skills"
      data-skill={skills[i][0].toLowerCase().replace(/\s+/g, "-")}
      style={{ "--tone": color } as React.CSSProperties}
    >
      <Petals />
      <small>04　 /　 術式</small>
      <h2>Cursed techniques</h2>
      <div className="selector">
        {skills.map(([name], n) => (
          <button
            key={name}
            data-name={name.toLowerCase().replace(/\s+/g, "-")}
            aria-pressed={i === n}
            onMouseEnter={() => {
              if (n !== i && matchMedia("(hover:hover)").matches) select(n);
            }}
            onClick={() => select(n)}
          >
            <span>0{n + 1}</span> {name} <em>{skills[n][1]}</em>
            <b>{skills[n][3]}</b>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="skillText">
        <h3>{title}</h3>
        <p>{stack}</p>
      </div>
    </section>
  );
}
export function Engine() {
  const menu = useRef<HTMLDialogElement>(null),
    intro = useRef<HTMLDialogElement>(null),
    [zone, setZone] = useState("home"),
    [skillIdx, setSkillIdx] = useState(0);
  useEffect(() => {
    const onSkill = (e: Event) => {
      const idx = (e as CustomEvent<number>).detail;
      if (typeof idx === "number") setSkillIdx(idx);
    };
    window.addEventListener("skill-change", onSkill);
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.ticker.lagSmoothing(0);
    const mm = gsap.matchMedia();
    const gate = intro.current!;
    let done = false;
    function close() {
      done = true;
      gate.close();
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id || "passage";
            setZone(id);
            if (e.target.tagName === "SECTION") {
              document.querySelector("header")!.dataset.current = id;
              document.querySelectorAll("header a").forEach((a) => {
                if (a.getAttribute("href") === "#" + id)
                  a.setAttribute("aria-current", "location");
                else a.removeAttribute("aria-current");
              });
            }
          }
        }),
      { rootMargin: "-42% 0px -42% 0px" },
    );
    document
      .querySelectorAll("section, .passage")
      .forEach((s) => observer.observe(s));
    document
      .querySelectorAll<HTMLImageElement>(".marker img, .watcher, .squad img")
      .forEach((img) => {
        if (typeof img.decode === "function") img.decode().catch(() => {});
      });
    function progress() {
      document.querySelector<HTMLElement>(".progress")!.style.transform =
        "scaleX(" +
        scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight) +
        ")";
    }
    window.addEventListener("scroll", progress);
    mm.add("(prefers-reduced-motion:no-preference)", () => {
      let timer = 0;
      if (!location.hash && !scrollY && !sessionStorage.getItem("awaken")) {
        gate.showModal();
        sessionStorage.setItem("awaken", "1");
        const tl = gsap
          .timeline({ paused: true, onComplete: close })
          .fromTo(
            ".sigil",
            { scaleY: 0.03, opacity: 0.3 },
            { scaleY: 1, opacity: 1, duration: 0.8 },
          )
          .to(gate, {
            clipPath: "inset(50% 0% 50% 0%)",
            duration: 0.76,
            ease: "power3.inOut",
          })
          .from(
            "h1 span,.copy p,.copy .cta",
            { y: 32, opacity: 0, stagger: 0.08, duration: 0.48 },
            1.21,
          );
        const skip = () => {
          tl.progress(1);
          close();
        };
        gate.onclick = skip;
        gate.oncancel = skip;
        timer = window.setTimeout(skip, 2800);
        document
          .querySelector<HTMLImageElement>(".hero")!
          .decode()
          .then(() => {
            if (!done) tl.play();
          })
          .catch(skip);
      }
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#home",
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
          defaults: { ease: "none", force3D: true },
        })
        .from(".band:nth-of-type(2)", { x: "120vw", duration: 0.64 }, 0)
        .from(".band:nth-of-type(3)", { x: "-120vw", duration: 0.64 }, 0.18)
        .to(".hero", { scale: 1.12, duration: 1 }, 0)
        .to(".copy h1", { yPercent: -12, duration: 1 }, 0);
      gsap.fromTo(
        ".door span",
        { opacity: 0 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: ".passage",
            start: "88% bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
      const fly = gsap.timeline({
        scrollTrigger: {
          trigger: ".passage",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
        defaults: { ease: "none", force3D: true },
      });
      fly
        .to(".rail", { z: 6300, duration: 10 }, 0)
        .to(".rail", { rotationZ: 6, duration: 2 }, 0)
        .to(".rail", { rotationZ: -6, duration: 4 }, 2)
        .to(".rail", { rotationZ: 0, duration: 3 }, 6)
        .to(".caption", { opacity: 0, duration: 1 }, 8);
      gsap.utils.toArray<HTMLElement>(".marker").forEach((el, i) => {
        fly
          .fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.34 }, i * 2.56)
          .to(el, { opacity: 0, duration: 0.4 }, i * 2.62 + 1.62);
      });
      return () => {
        clearTimeout(timer);
        close();
      };
    });
    mm.add(
      "(min-width: 801px) and (prefers-reduced-motion:no-preference)",
      () => {
        const crow = gsap.timeline({
          scrollTrigger: {
            trigger: "#origin",
            start: "top 85%",
            endTrigger: "#allies",
            end: "bottom 25%",
            scrub: 0.45,
          },
          defaults: { ease: "sine.inOut", force3D: true },
        });
        crow
          .fromTo(
            ".messenger",
            { x: "105vw", y: "24vh", xPercent: -50, yPercent: -50, rotate: -10 },
            { x: "20vw", y: "34vh", rotate: -8, duration: 1.4 },
            0,
          )
          .to(".raven", { scaleX: 1, duration: 0.05 }, 0)
          .to(".messenger", { x: "58vw", y: "36vh", rotate: 6, duration: 1.4 })
          .to(".messenger", { x: "40vw", y: "54vh", rotate: -10, duration: 1.4 })
          .to(".messenger", { x: "16vw", y: "28vh", rotate: 10, duration: 1.2 })
          .to(".raven", { scaleX: -1, duration: 0.15 }, "<+0.9")
          .to(".messenger", { x: "78vw", y: "22vh", rotate: 8, duration: 2.2 })
          .to(".raven", { scaleX: 1, duration: 0.15 })
          .to(".messenger", { x: "88vw", y: "22vh", rotate: -8, duration: 1.4 })
          .to(".messenger", { x: "14vw", y: "70vh", rotate: -12, duration: 1.8 })
          .to(".raven", { scaleX: -1, duration: 0.15 })
          .to(".messenger", { x: "76vw", y: "42vh", rotate: 9, duration: 1.6 })
          .to(".raven", { scaleX: 1, duration: 0.15 })
          .to(".messenger", { x: "24vw", y: "28vh", rotate: -7, duration: 1.2 })
          .to(".messenger", { x: "-15vw", y: "22vh", rotate: -12, duration: 1.0 });
        gsap.from(".watcher", {
          xPercent: -45,
          opacity: 0,
          scrollTrigger: {
            trigger: "#origin",
            start: "top 84%",
            end: "top 34%",
            scrub: true,
          },
        });
        gsap.from(".squad img", {
          yPercent: 38,
          opacity: 0,
          stagger: 0.15,
          scrollTrigger: {
            trigger: "#allies",
            start: "top 83%",
            end: "top 28%",
            scrub: true,
          },
        });
        gsap.utils
          .toArray<HTMLElement>(
            "#origin p,#origin h2,#skills h2,#records h2,.record,#allies h2,#contact h2",
          )
          .forEach((el) =>
            gsap.from(el, {
              y: 36,
              opacity: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 96%",
                end: "top 74%",
                scrub: 0.25,
              },
            }),
          );
        gsap.to(".strip", {
          xPercent: -14,
          scrollTrigger: { trigger: "#allies", scrub: true },
        });
        const finale = gsap.timeline({
          scrollTrigger: {
            trigger: "#contact",
            start: "top 96%",
            end: "top 18%",
            scrub: 0.35,
          },
          defaults: { ease: "none" },
        });
        finale
          .fromTo(
            ".void-finale-bg",
            { scale: 1.24, opacity: 0.3 },
            { scale: 1, opacity: 0.95, duration: 1 },
            0,
          )
          .fromTo(
            ".void-finale-rings",
            { scale: 0.42, rotation: -36, opacity: 0.12 },
            { scale: 1, rotation: 18, opacity: 0.9, duration: 1 },
            0,
          )
          .fromTo(
            ".void-finale-orb",
            { scale: 0.25, opacity: 0.1 },
            { scale: 1, opacity: 0.88, duration: 1 },
            0,
          )
          .from(
            "#contact > small, #contact .email, #contact .links, #contact .cta",
            { y: 28, opacity: 0, stagger: 0.08, duration: 0.55 },
            0.35,
          );
        gsap.to(".work-pin", {
          scale: 0.84,
          y: -32,
          opacity: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: ".work-grid",
            start: "top 92%",
            end: "top 20%",
            scrub: 0.35,
          },
        });
        gsap.utils.toArray<HTMLElement>(".dcard").forEach((card, i) => {
          const frame = card.querySelector<HTMLElement>(".dcard-frame");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 96%",
              end: "bottom 5%",
              toggleActions: "play complete play reverse",
            },
          });
          tl.from(
            card,
            {
              y: 48,
              opacity: 0,
              duration: 0.65,
              delay: (i % 3) * 0.06,
              ease: "power2.out",
            },
            0,
          );
          if (frame) {
            tl.from(
              frame,
              {
                y: 18,
                opacity: 0,
                duration: 0.7,
                ease: "power2.out",
              },
              0.08,
            );
          }
        });
      },
    );
    mm.add(
      "(max-width: 800px) and (prefers-reduced-motion:no-preference)",
      () => {
        const mobCrow = gsap.timeline({
          scrollTrigger: {
            trigger: "#origin",
            start: "top 85%",
            endTrigger: "#allies",
            end: "bottom 25%",
            scrub: 0.3,
          },
          defaults: { ease: "sine.inOut", force3D: true },
        });
        mobCrow
          .fromTo(
            ".messenger",
            { x: "84vw", y: "22vh", xPercent: -50, yPercent: -50, rotate: -10 },
            { x: "22vw", y: "30vh", rotate: -6, duration: 1.5 },
            0,
          )
          .to(".raven", { scaleX: 1, duration: 0.05 }, 0)
          .to(".raven", { scaleX: -1, duration: 0.12 })
          .to(".messenger", { x: "80vw", y: "24vh", rotate: 8, duration: 1.8 })
          .to(".raven", { scaleX: 1, duration: 0.12 })
          .to(".messenger", { x: "22vw", y: "36vh", rotate: -8, duration: 1.8 })
          .to(".raven", { scaleX: -1, duration: 0.12 })
          .to(".messenger", { x: "80vw", y: "26vh", rotate: 8, duration: 1.8 })
          .to(".raven", { scaleX: 1, duration: 0.12 })
          .to(".messenger", { x: "20vw", y: "24vh", rotate: -8, duration: 1.5 });
        const cards = gsap.utils.toArray<HTMLElement>(".dcard");
        const revealVisible = () => {
          const cutoff = window.innerHeight * 0.98;
          cards.forEach((c) => {
            if (c.getBoundingClientRect().top <= cutoff) c.classList.add("is-in");
          });
        };
        document.documentElement.classList.add("mob-anim");
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (
                entry.isIntersecting ||
                entry.boundingClientRect.top <= window.innerHeight
              ) {
                entry.target.classList.add("is-in");
                io.unobserve(entry.target);
              }
            });
          },
          { rootMargin: "40px 0px 40px 0px", threshold: 0.01 },
        );
        cards.forEach((c) => {
          if (c.getBoundingClientRect().top <= window.innerHeight * 0.98) {
            c.classList.add("is-in");
          } else {
            io.observe(c);
          }
        });
        window.addEventListener("scroll", revealVisible, { passive: true });
        return () => {
          io.disconnect();
          window.removeEventListener("scroll", revealVisible);
          document.documentElement.classList.remove("mob-anim");
          cards.forEach((c) => c.classList.remove("is-in"));
        };
      },
    );
    mm.add(
      "(min-width: 1000px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
          wheelMultiplier: 1,
          anchors: false,
        });
        const tick = (t: number) => lenis.raf(t * 1000);
        gsap.ticker.add(tick);
        lenis.on("scroll", ScrollTrigger.update);
        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    const settleId = window.setTimeout(refresh, 350);
    return () => {
      window.removeEventListener("skill-change", onSkill);
      window.removeEventListener("load", refresh);
      window.clearTimeout(settleId);
      mm.revert();
      observer.disconnect();
      window.removeEventListener("scroll", progress);
    };
  }, []);
  const crowMessage =
    zone === "skills"
      ? [
          "Choose a technique",
          "Build the interface",
          "Connect the cloud",
          "Explore the tools",
        ][skillIdx]
      : (
          {
            home: "Six Eyes awakened",
            origin: "Jujutsu High — Origin",
            passage: "Enter the corridor",
            work: "05 Domain Expansions",
            records: "Battles & Records",
            allies: "Developer communities",
            contact: "Beyond the limits",
          }[zone] ?? "Scroll along"
        );
  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <dialog aria-label="Awakening" ref={intro} className="intro">
        <span className="intro-lines" aria-hidden="true" />
        <div className="sigil">
          <Image src="/eye.svg" width={150} height={110} alt="Six Eyes" />
          六眼
        </div>
        <button>Skip intro ↓</button>
      </dialog>
      <header>
        <div className="progress" />
        <a href="#home" className="brand">
          <Image src="/eye.svg" width={42} height={35} alt="" />
          The Six Eyes
        </a>
        <nav>
          <a href="#origin">Origin</a>
          <a href="#work">Projects</a>
          <a href={resumePath} target="_blank" rel="noopener noreferrer">
            Resume ↗
          </a>
          <a href="#contact">Contact ↗</a>
        </nav>
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() => menu.current?.showModal()}
        >
          Menu ☰
        </motion.button>
      </header>
      <dialog ref={menu} aria-label="Chapters" data-lenis-prevent="">
        <button onClick={() => menu.current?.close()}>Close ×</button>
        {chapters.map((id, i) => (
          <a key={id} href={"#" + id} onClick={() => menu.current?.close()}>
            0{i + 2}　{id}
          </a>
        ))}
        <a
          href={resumePath}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => menu.current?.close()}
        >
          Resume ↗
        </a>
      </dialog>
      <div
        className="crow-stage"
        data-active={zone !== "home" && zone !== "contact" ? "true" : "false"}
        aria-hidden="true"
      >
        <Crow message={crowMessage} />
      </div>
    </>
  );
}
