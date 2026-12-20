"use client";
import { Crow } from "./Crow";
import { CursedEmbers } from "./CursedEmbers";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { chapters, resumePath, skills } from "./data";
const skillArt = ["gojo", "sukuna", "toji", "mahito"] as const;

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
            <span className="selector-bg" aria-hidden="true" />
            <span className="selector-art" aria-hidden="true">
              <Image
                src={`/${skillArt[n]}.webp`}
                alt=""
                width={320}
                height={380}
                loading="eager"
                sizes="(max-width:800px) 180px, 260px"
              />
            </span>
            <span className="selector-num">0{n + 1}</span>
            <strong className="selector-title">{name}</strong>
            <em>{skills[n][1]}</em>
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
    flightRef = useRef<gsap.core.Tween | null>(null),
    flightDirRef = useRef<1 | -1>(-1),
    pendingFlightRef = useRef(false),
    zoneRef = useRef("home"),
    velRef = useRef(0),
    lastScrollAtRef = useRef(0),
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
      .querySelectorAll<HTMLImageElement>(
        ".corridor-char img, .selector-art img, .watcher, .squad img",
      )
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
    gsap.utils
      .toArray<SVGPathElement>(".stage svg path")
      .forEach((path) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        path.style.strokeDashoffset = String(len);
      });

    mm.add("(prefers-reduced-motion:no-preference)", () => {
      let timer = 0;
      const revealLimitlessPaths = () => {
        gsap.to(".stage svg path", {
          strokeDashoffset: 0,
          duration: 1.5,
          stagger: 0.22,
          ease: "power2.out",
        });
        gsap.fromTo(
          ".hero-curtain",
          { yPercent: 100 },
          {
            yPercent: 0,
            duration: 1.0,
            ease: "expo.inOut",
            clearProps: "transform",
          },
        );
        gsap.fromTo(
          ".hero-curtain-in",
          { yPercent: -100 },
          {
            yPercent: 0,
            duration: 1.0,
            ease: "expo.inOut",
            clearProps: "transform",
          },
        );
      };

      if (!location.hash && !scrollY && !sessionStorage.getItem("awaken")) {
        gate.showModal();
        sessionStorage.setItem("awaken", "1");
        const heroChars = gsap.utils.toArray<HTMLElement>(".hero-ch");
        const mid = (heroChars.length - 1) * 0.5;
        const tl = gsap
          .timeline({
            paused: true,
            onComplete: () => {
              close();
              revealLimitlessPaths();
            },
          })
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
            heroChars,
            {
              yPercent: 110,
              xPercent: (i: number) => (i - mid) * 24,
              opacity: 0,
              stagger: { each: 0.032, from: "center" },
              duration: 0.95,
              ease: "expo.out",
              clearProps: "transform,opacity",
            },
            1.21,
          )
          .from(
            ".copy p,.copy .cta",
            {
              y: 32,
              opacity: 0,
              stagger: 0.08,
              duration: 0.48,
              clearProps: "transform,opacity",
            },
            1.28,
          );
        const skip = () => {
          tl.progress(1);
          close();
          revealLimitlessPaths();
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
      } else {
        revealLimitlessPaths();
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
        .to(".copy h1", { yPercent: -12, duration: 1 }, 0)
        .to(".stage svg", { yPercent: -8, duration: 1 }, 0);
      const smooth = (a: number, b: number, x: number) => {
        const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
        return t * t * (3 - 2 * t);
      };
      const castNodes = gsap.utils
        .toArray<HTMLElement>(".corridor-char")
        .map((el) => ({
          el,
          z: Number(el.dataset.z || 0),
          side: Number(el.dataset.side || 0),
          boss: el.classList.contains("corridor-char--boss"),
          aura: el.querySelector<HTMLElement>(".corridor-aura"),
        }));
      const updateCast = (progress: number) => {
        const camZ = progress * 6420;
        const isMob = window.innerWidth <= 800;
        const focal = isMob ? 500 : 680;
        const laneX = isMob ? 132 : 340;
        for (let i = 0; i < castNodes.length; i++) {
          const c = castNodes[i];
          const dist = c.z - camZ;
          if (dist < 60 || dist > 2350) {
            c.el.style.visibility = "hidden";
            continue;
          }
          const persp = Math.max(0.2, Math.min(1.42, focal / dist));
          const fadeIn = 1 - smooth(1500, 2350, dist);
          const fadeOut = smooth(85, 290, dist);
          const alpha = fadeIn * fadeOut;
          const lunge = 1 - smooth(220, 780, dist);
          const scale = persp * (1 + lunge * (c.boss ? 0.16 : 0.08));
          const tx = c.side * laneX * persp * (1 + lunge * 0.22);
          const ty = (c.boss ? 18 : 26) * persp - lunge * (c.boss ? 16 : 8);
          c.el.style.visibility = alpha > 0.015 ? "visible" : "hidden";
          c.el.style.opacity = alpha.toFixed(3);
          c.el.style.zIndex = String(Math.round(3000 - dist));
          c.el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          if (c.aura) {
            c.aura.style.opacity = (0.36 + lunge * 0.56).toFixed(2);
          }
        }
      };
      updateCast(0);
      const fly = gsap.timeline({
        scrollTrigger: {
          trigger: ".passage",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => updateCast(self.progress),
        },
        defaults: { ease: "none", force3D: true },
      });
      fly
        .to(".rail", { z: 6420, duration: 10 }, 0)
        .to(".rail", { rotationZ: 6, duration: 2 }, 0)
        .to(".rail", { rotationZ: -6, duration: 4 }, 2)
        .to(".rail", { rotationZ: 0, duration: 3 }, 6)
        .to(".caption", { opacity: 0, duration: 0.8 }, 7.5)
        .fromTo(
          ".door-left",
          { xPercent: 0 },
          { xPercent: -102, ease: "power2.inOut", duration: 1.95 },
          8.0,
        )
        .fromTo(
          ".door-right",
          { xPercent: 0 },
          { xPercent: 102, ease: "power2.inOut", duration: 1.95 },
          8.0,
        )
        .fromTo(
          ".door-portal",
          { scale: 0.84, opacity: 0.35 },
          { scale: 1.08, opacity: 1, ease: "power2.out", duration: 1.95 },
          8.0,
        )
        .fromTo(
          ".door-heading",
          { opacity: 0, scale: 0.86, y: 24 },
          { opacity: 1, scale: 1, y: 0, ease: "power2.out", duration: 1.5 },
          8.35,
        );
      const mob = window.innerWidth <= 800;
      gsap.from(".watcher", {
        xPercent: mob ? -12 : -18,
        opacity: mob ? 1 : 0,
        duration: mob ? 0.65 : 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#origin",
          start: "top 90%",
          once: true,
        },
      });
      gsap.from(".squad img", {
        yPercent: mob ? 16 : 24,
        opacity: mob ? 1 : 0,
        stagger: 0.1,
        duration: mob ? 0.6 : 0.75,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#allies",
          start: "top 90%",
          once: true,
        },
      });
      const splitWordsAndChars = (heading: HTMLElement): HTMLElement[] => {
        if (heading.dataset.split === "1") {
          return Array.from(heading.querySelectorAll<HTMLElement>(".ch"));
        }
        const nodes = Array.from(heading.childNodes);
        const frag = document.createDocumentFragment();
        for (const node of nodes) {
          if (node.nodeType === Node.TEXT_NODE) {
            const parts = (node.textContent ?? "").split(/(\s+)/);
            for (const part of parts) {
              if (!part) continue;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(part));
              } else {
                const word = document.createElement("span");
                word.className = "word";
                for (const glyph of Array.from(part)) {
                  const ch = document.createElement("span");
                  ch.className = "ch";
                  ch.textContent = glyph;
                  word.appendChild(ch);
                }
                frag.appendChild(word);
              }
            }
          } else {
            frag.appendChild(node.cloneNode(true));
          }
        }
        heading.replaceChildren(frag);
        heading.dataset.split = "1";
        return Array.from(heading.querySelectorAll<HTMLElement>(".ch"));
      };
      gsap.utils
        .toArray<HTMLElement>(
          "#origin h2,#skills h2,#records h2,#allies h2,#contact h2",
        )
        .forEach((heading) => {
          const chars = splitWordsAndChars(heading);
          if (!chars.length) return;
          gsap.from(chars, {
            yPercent: mob ? 65 : 100,
            rotation: mob ? 5 : 8,
            opacity: mob ? 0.35 : 0,
            stagger: 0.016,
            duration: mob ? 0.6 : 0.8,
            ease: "power4.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: heading,
              start: "top 95%",
              once: true,
            },
          });
        });
      gsap.from(".selector button", {
        y: mob ? 18 : 28,
        opacity: mob ? 1 : 0,
        stagger: 0.06,
        duration: 0.55,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".selector",
          start: "top 92%",
          once: true,
        },
      });
      gsap.utils
        .toArray<HTMLElement>(
          "#origin p,.record,#contact > small,#contact .email,#contact .links,#contact .cta",
        )
        .forEach((el) =>
          gsap.from(el, {
            y: mob ? 18 : 26,
            opacity: mob ? 1 : 0,
            duration: mob ? 0.5 : 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 96%",
              once: true,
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
        );
      gsap.utils.toArray<HTMLElement>(".dcard").forEach((card, i) => {
        const frame = card.querySelector<HTMLElement>(".dcard-frame");
        if (mob) {
          gsap.from(card, {
            y: 26,
            scale: 0.985,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 98%",
              once: true,
            },
          });
          return;
        }
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 96%",
            once: true,
          },
        });
        tl.from(
          card,
          {
            y: 36,
            opacity: 0,
            duration: 0.65,
            delay: (i % 3) * 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0,
        );
        if (frame) {
          tl.from(
            frame,
            {
              y: 14,
              opacity: 0,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.06,
          );
        }
      });
      return () => {
        clearTimeout(timer);
        close();
      };
    });
    mm.add(
      "(min-width: 801px) and (prefers-reduced-motion:no-preference)",
      () => {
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
      },
    );
    mm.add(
      "(max-width: 800px) and (prefers-reduced-motion:no-preference)",
      () => {
        gsap.from(".work-pin", {
          y: 22,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".work-pin",
            start: "top 95%",
            once: true,
          },
        });
        gsap.utils.toArray<HTMLElement>(".selector button").forEach((btn) => {
          ScrollTrigger.create({
            trigger: btn,
            start: "top 58%",
            end: "bottom 58%",
            toggleClass: { targets: btn, className: "is-on" },
          });
        });
      },
    );
    mm.add(
      "(min-width: 1000px) and (pointer:fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const lenis = new Lenis({
          lerp: 0.085,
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
    mm.add(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion:no-preference)",
      () => {
        const depthLayers = gsap.utils
          .toArray<HTMLElement>(".stage [data-depth]")
          .map((el) => ({
            depth: Number(el.dataset.depth || 0),
            qx: gsap.quickTo(el, "x", { duration: 1.0, ease: "power3.out" }),
            qy: gsap.quickTo(el, "y", { duration: 1.0, ease: "power3.out" }),
          }));
        if (!depthLayers.length) return;
        const onMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          if (window.scrollY > window.innerHeight * 1.1) return;
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          for (const layer of depthLayers) {
            layer.qx(nx * layer.depth);
            layer.qy(ny * layer.depth * 0.6);
          }
        };
        const onLeave = () => {
          for (const layer of depthLayers) {
            layer.qx(0);
            layer.qy(0);
          }
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("mouseleave", onLeave, {
          passive: true,
        });
        return () => {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("mouseleave", onLeave);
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
  useEffect(() => {
    let lastY = window.scrollY;
    let lastT = performance.now();
    const onScrollVel = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastT);
      const v = (Math.abs(window.scrollY - lastY) / dt) * 1000;
      velRef.current = velRef.current * 0.7 + v * 0.3;
      lastY = window.scrollY;
      lastT = now;
      lastScrollAtRef.current = now;
    };
    window.addEventListener("scroll", onScrollVel, { passive: true });
    return () => window.removeEventListener("scroll", onScrollVel);
  }, []);
  useEffect(() => {
    zoneRef.current = zone;
    const activeZones = new Set([
      "origin",
      "skills",
      "passage",
      "work",
      "records",
      "allies",
    ]);
    const el = document.querySelector<HTMLElement>(".messenger");
    const raven = document.querySelector<HTMLElement>(".raven");
    const bubble = document.querySelector<HTMLElement>(".call");
    if (!el || !raven || !bubble) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "0";
      return;
    }
    if (!activeZones.has(zone)) {
      pendingFlightRef.current = false;
      flightRef.current?.kill();
      flightRef.current = null;
      gsap.to(el, { opacity: 0, duration: 0.18, overwrite: true });
      return;
    }

    let cancelled = false;
    let timerId = 0;

    const launch = () => {
      if (cancelled || !activeZones.has(zoneRef.current)) return;
      if (flightRef.current?.isActive()) {
        pendingFlightRef.current = true;
        return;
      }
      pendingFlightRef.current = false;
      const dir = flightDirRef.current;
      flightDirRef.current = dir === -1 ? 1 : -1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mob = w <= 800;
      const margin = mob ? 120 : 210;
      const startX = dir === 1 ? -margin : w + margin;
      const endX = dir === 1 ? w + margin : -margin;
      const bandY = h * (dir === 1 ? 0.22 : 0.31);
      const amp = mob ? 24 : 48;
      const state = { p: 0 };

      raven.style.transform = `scaleX(${dir === 1 ? -1 : 1})`;
      gsap.killTweensOf(el);
      flightRef.current = gsap.to(state, {
        p: 1,
        duration: mob ? 4.4 : 6.0,
        ease: "none",
        onUpdate: () => {
          const p = state.p;
          const x = startX + (endX - startX) * p;
          const y = bandY + Math.sin(p * Math.PI * 2.2) * amp;
          const rot = dir * Math.cos(p * Math.PI * 2.2) * 8;
          const alpha =
            p < 0.08 ? p / 0.08 : p > 0.91 ? Math.max(0, (1 - p) / 0.09) : 1;
          const callAlpha =
            p < 0.16
              ? Math.max(0, (p - 0.05) / 0.11)
              : p > 0.82
                ? Math.max(0, (0.91 - p) / 0.09)
                : 1;
          el.style.opacity = String(alpha);
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(1)}deg)`;
          bubble.style.opacity = String(callAlpha);
        },
        onComplete: () => {
          el.style.opacity = "0";
          flightRef.current = null;
          if (pendingFlightRef.current && activeZones.has(zoneRef.current)) {
            pendingFlightRef.current = false;
            timerId = window.setTimeout(launch, 120);
          }
        },
      });
    };

    const scheduleTry = (attempt = 0) => {
      if (cancelled) return;
      const recentScroll = performance.now() - lastScrollAtRef.current < 130;
      if (!recentScroll || velRef.current <= 1200 || attempt >= 3) {
        velRef.current = 0;
        launch();
      } else {
        timerId = window.setTimeout(() => scheduleTry(attempt + 1), 160);
      }
    };

    timerId = window.setTimeout(() => scheduleTry(0), 160);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [zone]);
  useEffect(() => () => { flightRef.current?.kill(); }, []);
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
      <CursedEmbers zone={zone} paused={zone === "passage"} />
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
