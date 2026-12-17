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
      <Crow
        message={
          [
            "Choose a technique",
            "Build the interface",
            "Connect the cloud",
            "Explore the tools",
          ][i]
        }
      />
    </section>
  );
}
export function Engine() {
  const menu = useRef<HTMLDialogElement>(null),
    intro = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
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
            document.querySelector("header")!.dataset.current = e.target.id;
            document.querySelectorAll("header a").forEach((a) => {
              if (a.getAttribute("href") === "#" + e.target.id)
                a.setAttribute("aria-current", "location");
              else a.removeAttribute("aria-current");
            });
          }
        }),
      { rootMargin: "-35% 0px -55%" },
    );
    document.querySelectorAll("section").forEach((s) => observer.observe(s));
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
          defaults: { ease: "none" },
        })
        .from(".band:nth-of-type(2)", { x: "120vw", duration: 0.64 }, 0)
        .from(".band:nth-of-type(3)", { x: "-120vw", duration: 0.64 }, 0.18)
        .to(".hero", { scale: 1.12, duration: 1 }, 0)
        .to(".copy h1", { yPercent: -12, duration: 1 }, 0);
      const crow = gsap.timeline({
        scrollTrigger: {
          trigger: "#skills",
          start: "top 95%",
          end: "bottom 21%",
          scrub: 0.32,
        },
        defaults: { ease: "sine.inOut" },
      });
      crow
        .fromTo(
          ".messenger",
          { left: "110%", top: "8%", rotate: -14 },
          { left: "54%", top: "30%", rotate: 4, duration: 2 },
        )
        .to(".messenger", { left: "43%", top: "45%", rotate: -8, duration: 2 })
        .to(".messenger", { left: "38%", top: "58%", rotate: 4, duration: 2 })
        .to(".messenger", {
          left: "43%",
          top: "67%",
          rotate: -12,
          duration: 1.5,
        })
        .to(".messenger", { left: "-25%", top: "69%", duration: 1.5 });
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
      gsap.fromTo(
        ".door span",
        { opacity: 0 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: ".passage",
            start: () =>
              document.querySelector<HTMLElement>(".passage")!.offsetTop +
              (document.querySelector<HTMLElement>(".passage")!.offsetHeight -
                innerHeight) *
                0.96,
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
        defaults: { ease: "none" },
      });
      fly
        .to(".rail", { z: 6300, duration: 10 }, 0)
        .to(".rail", { rotationZ: 8, duration: 2 }, 0)
        .to(".rail", { rotationZ: -8, duration: 4 }, 2)
        .to(".rail", { rotationZ: 0, duration: 3 }, 6)
        .to(".caption", { opacity: 0, duration: 1 }, 8);
      gsap.utils.toArray<HTMLElement>(".marker").forEach((el, i) => {
        fly
          .fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.34 }, i * 2.56)
          .to(el, { opacity: 0, duration: 0.4 }, i * 2.62 + 1.62);
      });
      gsap.utils
        .toArray<HTMLElement>("#origin p,h2,.record")
        .forEach((el) =>
          gsap.from(el, {
            clipPath: "inset(0 0 100% 0)",
            y: 35,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 98%",
              end: "top 72%",
              scrub: true,
            },
          }),
        );
      gsap.from("#work > p, #work > .links a", {
        y: 24,
        opacity: 0,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#work > .links",
          start: "top 98%",
          end: "top 78%",
          scrub: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>("#work article")
        .forEach((article, idx) => {
          const even = idx % 2 === 1;
          const content = article.querySelectorAll<HTMLElement>(":scope > div > *");
          const copyCol = article.querySelector<HTMLElement>(":scope > div");
          const fig = article.querySelector<HTMLElement>("figure");
          const img = article.querySelector<HTMLElement>("figure img");
          const proj = gsap.timeline({
            scrollTrigger: {
              trigger: article,
              start: "top 95%",
              end: "bottom 15%",
              scrub: true,
            },
          });
          proj.fromTo(
            article,
            { "--seal": 0 } as gsap.TweenVars,
            { "--seal": 1, duration: 0.32, ease: "power2.out" } as gsap.TweenVars,
            0,
          );
          if (content.length) {
            proj.from(
              content,
              {
                y: 36,
                x: even ? 26 : -26,
                opacity: 0,
                duration: 0.24,
                stagger: 0.035,
                ease: "power2.out",
              },
              0.02,
            );
          }
          if (fig) {
            proj
              .fromTo(
                fig,
                {
                  clipPath: "inset(0 0 100% 0)",
                  y: 64,
                  scale: 0.9,
                  rotationX: 8,
                  rotationY: even ? 6 : -6,
                  transformPerspective: 1100,
                },
                {
                  clipPath: "inset(0 0 0% 0)",
                  y: 0,
                  scale: 1,
                  rotationX: 0,
                  rotationY: 0,
                  duration: 0.36,
                  ease: "power2.out",
                },
                0,
              )
              .to(
                fig,
                { y: -24, scale: 0.985, duration: 0.64, ease: "none" },
                0.36,
              );
          }
          if (img) {
            proj
              .fromTo(
                img,
                { scale: 1.18, yPercent: -4 },
                { scale: 1.02, yPercent: 0, duration: 0.36, ease: "power2.out" },
                0,
              )
              .to(
                img,
                { yPercent: 4, scale: 1.04, duration: 0.64, ease: "none" },
                0.36,
              );
          }
          if (copyCol) {
            proj.to(
              copyCol,
              { y: 16, duration: 0.64, ease: "none" },
              0.36,
            );
          }
        });
      gsap.to(".strip", {
        xPercent: -4,
        scrollTrigger: { trigger: "#allies", scrub: true },
      });
      const finale = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top 95%",
          end: "top 10%",
          scrub: true,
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
      return () => {
        clearTimeout(timer);
        close();
      };
    });
    mm.add(
      "(min-width: 1000px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const lenis = new Lenis({
          lerp: 0.14,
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
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      mm.revert();
      observer.disconnect();
      window.removeEventListener("scroll", progress);
    };
  }, []);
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
    </>
  );
}
