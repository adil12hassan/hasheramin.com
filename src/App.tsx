import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { EMAIL, GITHUB_USER, LINKS, LOCATION, NAME, PINNED } from "./data";

type Repo = { name: string; html_url: string; fork: boolean };
const SLIDES = [
  { title: "Software Engineer", img: "/gallery/profile.png" },
  { title: "Vision Researcher", img: "/gallery/mii.png" },
  { title: "Visual Designer", img: "/gallery/hood.png" },
];
const clean = (s: string) => s.replace(/[-_]/g, " ");
const based = LOCATION ? `Based in ${LOCATION}` : "Portfolio";
const SOCIAL_ICONS: Record<string, string> = {
  GitHub: "fa-brands fa-github",
  LinkedIn: "fa-brands fa-linkedin-in",
  X: "fa-brands fa-x-twitter",
};

function Panel({ repos, go }: { repos: Repo[]; go: (id: string) => void }) {
  return (
    <div className="bg-blood px-[4vw] pb-10 pt-8 text-black">
      <button onClick={() => go("#top")} className="display block text-6xl md:text-8xl">Home</button>
      <button onClick={() => go("#about")} className="display mt-6 block text-6xl md:text-8xl">About</button>
      <h2 className="display mb-6 mt-10 text-7xl md:text-[9rem]">My Projects</h2>
      {repos.map((r) => (
        <a key={r.name} href={r.html_url} target="_blank" rel="noreferrer"
          className="group flex items-center justify-between gap-4 border-b border-black/30 py-4">
          <span className="break-all text-4xl font-light uppercase transition-transform group-hover:translate-x-3 md:text-7xl">{clean(r.name)}</span>
          <span className="shrink-0 text-xl md:text-3xl">View ↗</span>
        </a>
      ))}
      {!repos.length && <a href={LINKS[0][1]} className="block text-3xl underline">See my work on GitHub</a>}

      <h2 className="display mt-24 text-7xl md:text-[8rem]">Contact</h2>
      <div className="mt-20 grid gap-12 md:grid-cols-[2fr_1fr] md:pl-[9vw]">
        <div className="text-2xl">
          <p>{LOCATION && <>{based}.<br /></>}Available worldwide.</p>
          <p className="mt-6">Software Engineer, Computer Vision Researcher,<br />Visual Designer and Executive.</p>
          <p className="display mt-14 text-3xl">Follow my work</p>
          <div className="mt-5 flex gap-4">
            {LINKS.map(([n, u]) => (
              <a key={n} href={u} target="_blank" rel="noreferrer" aria-label={n}
                className="grid size-12 place-items-center rounded-full bg-black text-xl text-blood">
                {n === "Substack"
                  ? <span aria-hidden="true"
                      className="size-6 bg-blood"
                      style={{
                        maskImage: "url(https://cdn.jsdelivr.net/npm/simple-icons@13/icons/substack.svg)",
                        WebkitMaskImage: "url(https://cdn.jsdelivr.net/npm/simple-icons@13/icons/substack.svg)",
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                        maskPosition: "center",
                        WebkitMaskPosition: "center",
                      }} />
                  : <i className={`${SOCIAL_ICONS[n]} text-xl`} aria-hidden="true" />}
              </a>
            ))}
          </div>
          <button onClick={() => go("#top")} className="display mt-20 block text-4xl">Back to top ↑</button>
          <p className="mt-6 font-bold">Have a project in mind?<br />Contact me.</p>
          <a href={`mailto:${EMAIL}`} className="break-all underline">{EMAIL}</a>
        </div>
        <div className="flex flex-col items-start gap-8">
          {LINKS.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer" className="display text-5xl">{n}</a>)}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [i, setI] = useState(0);
  const [repos, setRepos] = useState<Repo[]>([]);
  const lenis = useRef<Lenis | null>(null);
  const step = (d: number) => setI((v) => (v + d + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const l = new Lenis({ smoothWheel: !matchMedia("(prefers-reduced-motion: reduce)").matches });
    lenis.current = l;
    l.on("scroll", () => setScrolled(scrollY > innerHeight * 0.6));
    let id = requestAnimationFrame(function raf(t) { l.raf(t); id = requestAnimationFrame(raf); });
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`)
      .then((r) => (r.ok ? r.json() : []))
      .then((all: Repo[]) =>
        setRepos(PINNED.length ? all.filter((r) => PINNED.includes(r.name)) : all.filter((r) => !r.fork).slice(0, 4)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    open ? lenis.current?.stop() : lenis.current?.start();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    lenis.current?.start();
    lenis.current?.scrollTo(id);
  };
  const slide = SLIDES[i];

  return (
    <>
      {!scrolled && !open && (
        <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[4vw] py-8 text-blood">
          <span className="display text-4xl md:text-7xl">{NAME}</span>
          <button onClick={() => setOpen(true)} className="display text-3xl md:text-6xl">Menu</button>
        </header>
      )}
      {scrolled && !open && (
        <button onClick={() => setOpen(true)}
          className="display fixed right-0 top-16 z-30 rounded-l-lg bg-blood px-4 py-6 text-4xl text-black [writing-mode:vertical-rl]">
          Menu
        </button>
      )}
      {open && (
        <div data-lenis-prevent className="fixed inset-0 z-40 overflow-y-auto bg-blood">
          <button onClick={() => setOpen(false)} aria-label="Close menu"
            className="fixed left-1/2 top-6 z-10 size-20 -translate-x-1/2 rounded-full bg-black/65 text-4xl text-white">×</button>
          <Panel repos={repos} go={go} />
        </div>
      )}

      <main>
        <section id="top" className="grain relative h-svh overflow-hidden text-blood">
          <img src="/gallery/hood.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-black/30" />
          <img key={slide.img} src={slide.img} alt={slide.title}
            className="rise absolute left-[8vw] top-[21%] h-[60%] w-[84vw] rounded-md object-cover md:left-[21vw] md:w-[57vw]" />
          <h1 className="display pointer-events-none absolute bottom-[19%] w-full px-2 text-center text-[clamp(3.5rem,11vw,13rem)] md:right-[20vw] md:w-auto md:text-right">
            {slide.title}
          </h1>
          <div className="display absolute bottom-[11%] left-[8vw] right-[8vw] flex justify-between text-xl md:left-[26vw] md:right-[28vw] md:text-3xl">
            <span>{NAME}</span><span>2026</span>
          </div>
          <button onClick={() => step(-1)} aria-label="Previous" className="display absolute left-[2vw] top-1/2 text-6xl md:left-[7vw]">‹</button>
          <button onClick={() => step(1)} aria-label="Next" className="display absolute right-[2vw] top-1/2 text-6xl md:right-[7vw]">›</button>
          <div className="absolute bottom-0 left-0 flex items-end">
            {SLIDES.map((s, n) => (
              <button key={s.img} onClick={() => setI(n)} aria-label={s.title}
                className={`relative transition-all ${n === i ? "h-20 w-16 md:h-36 md:w-24" : "h-14 w-16 md:h-24 md:w-24"}`}>
                <img src={s.img} alt="" className="h-full w-full object-cover" />
                {n === i && <span className="display absolute inset-0 grid place-items-center bg-blood/80 text-2xl text-black">view</span>}
              </button>
            ))}
          </div>
        </section>

        <section id="about" className="relative min-h-svh overflow-hidden text-blood">
          <img src="/gallery/mii.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="relative grid min-h-svh content-between gap-8 px-[4vw] py-12 uppercase md:grid-cols-3">
            <p className="text-3xl">{LOCATION ? <>Based in <b>{LOCATION}</b></> : <b>Portfolio</b>}</p>
            <p className="pt-12 text-3xl">and remote<br />available everywhere</p>
            <span className="hidden md:block" />
            <div className="md:self-end">
              <img src="/eye.png" alt="" className="mb-3 w-20" />
              <h2 className="display text-[clamp(6rem,14vw,17rem)]">Hasher<br />Amin</h2>
              <p className="mt-4 max-w-md text-justify text-xl leading-tight">
                Hasher Amin builds software that can see and designs the way it looks, bringing together engineering, computer vision research and visual craft with a cinematic eye.
              </p>
              <div className="mt-2 h-0.5 bg-blood" />
            </div>
            <span className="hidden md:block" />
            <div className="flex flex-col items-end justify-between gap-10 text-right">
              <div className="mt-24">
                <p className="display text-5xl md:text-7xl">Software<br />Engineer</p>
                <p className="mt-10 text-3xl">Computer vision researcher</p>
              </div>
              <div>
                <span className="mb-8 ml-auto block size-24 bg-blood" />
                <p className="text-3xl">Latest project</p>
                <p className="display break-all text-4xl">{repos[0] ? clean(repos[0].name) : "On GitHub"}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer><Panel repos={repos} go={go} /></footer>
    </>
  );
}
