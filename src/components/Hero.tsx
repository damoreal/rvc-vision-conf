import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import manifestArt from "@/assets/manifestation.webp";

const phrases = [
  "The gathering where promises become visible...",
  "Five days in the glory of God...",
  "The conference you have been waiting for...",
];

const Hero = () => {
  const scene = useRef<HTMLElement>(null);
  const [activePhrase, setActivePhrase] = useState(0);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setTimeout(() => setActivePhrase((current) => (current + 1) % phrases.length), 5000);
    return () => window.clearTimeout(timer);
  }, [activePhrase, reducedMotion]);

  const moveScene = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || !scene.current) return;
    const bounds = scene.current.getBoundingClientRect();
    scene.current.style.setProperty("--scene-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 18}px`);
    scene.current.style.setProperty("--scene-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`);
  };

  const revealLight = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setRipple({ x: event.clientX - bounds.left, y: event.clientY - bounds.top, id: Date.now() });
  };

  const resetScene = () => {
    scene.current?.style.setProperty("--scene-x", "0px");
    scene.current?.style.setProperty("--scene-y", "0px");
  };

  return (
    <section ref={scene} className="manifest-hero relative isolate overflow-hidden bg-ink text-secondary-foreground"
      aria-label="RVC 2026 Manifestation" onPointerMove={moveScene} onPointerDown={revealLight}
      onPointerLeave={resetScene} onPointerUp={(event) => { if (event.pointerType === "touch") resetScene(); }}>
      <div className="manifest-scene pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="manifest-art-position">
          <div className="manifest-art-reveal">
            <img src={manifestArt} alt="" fetchPriority="high" loading="eager" decoding="async" className="manifest-art" />
            <img src={manifestArt} alt="" decoding="async" className="manifest-core" />
          </div>
        </div>
        <div key={activePhrase} className="manifest-light-response" />
        <div className="manifest-vignette absolute inset-0" />
        <div className="manifest-dust absolute inset-0">
          {Array.from({ length: 12 }, (_, index) => (
            <span key={index} className="ember" style={{ left: `${(index * 37 + 11) % 100}%`, bottom: `${(index * 17) % 35}%`, width: 3, height: 3, animationDuration: `${12 + index % 6}s`, animationDelay: `${-index * 1.7}s` }} />
          ))}
        </div>
        {ripple && <span key={ripple.id} className="manifest-touch-light" style={{ left: ripple.x, top: ripple.y }} onAnimationEnd={() => setRipple(null)} />}
      </div>

      <div className="manifest-layout relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-10">
        <div className="manifest-highlights hidden lg:block" aria-label="Conference highlights">
          {phrases.map((phrase, index) => (
            <Button key={phrase} variant="ghost" aria-pressed={activePhrase === index}
              onClick={() => setActivePhrase(index)} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActivePhrase(index); }}
              className={cn("mb-5 h-auto min-h-20 w-full justify-start whitespace-normal rounded-none border-l px-5 py-4 text-left font-heading text-lg font-semibold uppercase leading-relaxed transition-all duration-700 hover:bg-transparent",
                activePhrase === index ? "border-gold text-gold text-glow-gold" : "border-secondary-foreground/20 text-secondary-foreground/55 hover:text-gold")}>
              {phrase}
            </Button>
          ))}
        </div>

        <div className="manifest-content relative flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="manifest-kicker intro-reveal font-heading text-[0.65rem] font-bold uppercase leading-relaxed text-gold sm:text-xs">
            Running with the Vision Conference · 2026
          </p>
          <div className="manifest-art-space lg:hidden" aria-hidden="true" />
          <h1 className="manifest-title select-none font-display text-secondary-foreground text-glow-soft">
            <span className="intro-reveal block" style={{ animationDelay: "0.35s" }}>MANIFES</span>
            <span className="intro-reveal block text-gold text-glow-gold lg:ml-[12%]" style={{ animationDelay: "0.55s" }}>TATION</span>
          </h1>
          <p className="intro-reveal mt-6 hidden max-w-lg font-serif text-lg italic leading-relaxed text-secondary-foreground/85 lg:block" style={{ animationDelay: "0.8s" }}>
            Spirit-inspired teachings and impartation — empowering believers for the work of ministry, until Heaven's reality is made visible.
          </p>

          <div className="manifest-mobile-highlights mt-5 w-full max-w-sm lg:hidden" aria-label="Conference highlights">
            <div className="relative h-14">
              {phrases.map((phrase, index) => (
                <p key={phrase} aria-hidden={activePhrase !== index} className={cn("absolute inset-0 flex items-center justify-center px-3 font-heading text-sm font-semibold leading-relaxed text-gold transition-opacity duration-1000", activePhrase === index ? "opacity-100" : "opacity-0")}>
                  {phrase}
                </p>
              ))}
            </div>
            <div className="flex h-8 items-center justify-center" aria-label="Choose a conference highlight">
              {phrases.map((phrase, index) => (
                <Button key={phrase} variant="ghost" size="icon" aria-label={phrase} title={phrase} aria-pressed={activePhrase === index}
                  onClick={() => setActivePhrase(index)} className="h-8 w-10 hover:bg-transparent">
                  <span className={cn("h-1 transition-all duration-500", activePhrase === index ? "w-6 bg-gold" : "w-2 bg-secondary-foreground/35")} />
                </Button>
              ))}
            </div>
          </div>
          <div className="intro-reveal mt-5 flex justify-center gap-3 lg:mt-8 lg:justify-start" style={{ animationDelay: "1.05s" }}>
            <Button asChild size="lg" className="rounded-full bg-gold px-6 font-heading text-sm font-bold text-gold-foreground shadow-gold transition-transform hover:scale-105 hover:bg-gold-light lg:px-9 lg:text-base">
              <Link to="/registration">Register<span className="hidden lg:inline">&nbsp;Now</span></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-secondary-foreground/30 bg-ink/35 px-6 font-heading text-sm text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground lg:px-9 lg:text-base">
              <a href="#about">Explore<span className="hidden lg:inline">&nbsp;the Conference</span></a>
            </Button>
          </div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to content" className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-secondary-foreground/60 transition-colors hover:text-gold lg:block">
        <ChevronDown className="h-6 w-6 animate-float" />
      </a>
    </section>
  );
};

export default Hero;
