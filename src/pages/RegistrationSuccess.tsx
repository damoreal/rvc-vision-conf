import { Link, Navigate, useLocation } from "react-router-dom";
import { ArrowLeft, Home, Sparkles, ArrowRight, Check, MessageSquareHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import manifestArt from "@/assets/manifestation.webp";

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden><path d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Zm11.3 11.3 2.4 2.4-11.2 6.4 8.8-8.8Zm3.6-3.4 2.6 1.5c.8.5.8 1.6 0 2.1l-2.6 1.5-2.7-2.8 2.7-2.3ZM6.1 2.1l11.2 6.4-2.4 2.4-8.8-8.8Z"/></svg>
);
const AppleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor" aria-hidden><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5Z"/></svg>
);

const RegistrationSuccess = () => {
  const state = useLocation().state as {
    firstName?: string;
    message?: string;
    confirmationEmailSent?: boolean;
    confirmationEmailError?: string;
  } | null;
  if (typeof state?.message !== "string" || typeof state.confirmationEmailSent !== "boolean") {
    return <Navigate to="/registration" replace />;
  }

  const { firstName, message, confirmationEmailSent, confirmationEmailError } = state;
  return (
    <main className="relative min-h-screen bg-ink text-secondary-foreground overflow-hidden">
      <div className="absolute inset-x-0 top-0 flex justify-center pointer-events-none" aria-hidden>
        <img src={manifestArt} alt="" className="w-[min(140vw,62rem)] aspect-square object-cover opacity-70 ken-burns [mask-image:radial-gradient(circle_at_center,black_35%,transparent_70%)]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/75 to-ink" />
      <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] rounded-full bg-gold/15 blur-3xl breathe-gold" />

      <nav className="relative z-10 container mx-auto px-4 py-5 flex justify-between gap-3">
        <Link to="/registration" className="glass-light rounded-full px-4 py-2 text-sm font-heading font-semibold inline-flex items-center gap-2 hover:border-gold transition-colors">
          <ArrowLeft className="w-4 h-4" /> Registration
        </Link>
        <Link to="/" className="glass-light rounded-full px-4 py-2 text-sm font-heading font-semibold inline-flex items-center gap-2 hover:border-gold transition-colors">
          <Home className="w-4 h-4" /> Conference
        </Link>
      </nav>

      <section className="relative z-10 container mx-auto px-4 pt-8 pb-16 max-w-3xl text-center">
        <div className="intro-reveal mx-auto mb-6 w-20 h-20 rounded-full bg-gradient-gold flex items-center justify-center shadow-[var(--shadow-gold)]">
          <Check className="w-10 h-10 text-gold-foreground" strokeWidth={3} />
        </div>
        <p className="intro-reveal text-gold font-heading font-bold text-xs tracking-[0.3em] uppercase mb-3" style={{ animationDelay: "120ms" }}>
          Congratulations{firstName ? `, ${firstName}` : ""}
        </p>
        <h1 className="intro-reveal font-display uppercase text-5xl sm:text-7xl leading-[0.95] mb-4" style={{ animationDelay: "220ms" }}>
          You're <span className="text-gold text-glow-gold">RVC-bound</span>
        </h1>
        <p className="intro-reveal text-secondary-foreground/70 mb-3" style={{ animationDelay: "320ms" }}>
          Manifestation · 9th–13th December 2026 · The Godhouse Centre, Warri
        </p>
        <div role="status" className="intro-reveal text-secondary-foreground/90 mb-12" style={{ animationDelay: "360ms" }}>
          <p>{message}</p>
          {confirmationEmailSent && <p>Your confirmation email was accepted for delivery.</p>}
          {confirmationEmailError && <p>{confirmationEmailError}</p>}
        </div>

        <div className="grid sm:grid-cols-2 gap-5 text-left">
          <article className="intro-reveal group glass-dark rounded-lg p-7 flex flex-col" style={{ animationDelay: "450ms" }}>
            <Sparkles className="w-7 h-7 text-gold mb-4" />
            <h2 className="font-display uppercase text-2xl mb-2">Create your invite</h2>
            <p className="text-sm text-secondary-foreground/70 mb-6">Turn your photo into an "I am RVC-bound" design and share it.</p>
            <Button asChild size="lg" className="mt-auto self-start rounded-full bg-gradient-gold text-gold-foreground px-5 font-heading font-bold">
              <Link to="/invite">
              Create Invite <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </article>

          <article className="intro-reveal group rounded-lg border border-accent/50 bg-emerald-deep p-7 flex flex-col" style={{ animationDelay: "560ms" }}>
            <MessageSquareHeart className="w-7 h-7 text-gold mb-4" aria-hidden="true" />
            <h2 className="font-display uppercase text-2xl mb-2">Share your testimony</h2>
            <p className="text-sm text-secondary-foreground/70 mb-6">Share what God has done in your life through a past or present RVC with the ministry team.</p>
            <Button asChild size="lg" className="mt-auto self-start rounded-full bg-accent text-accent-foreground hover:bg-accent/85 px-5 font-heading font-bold">
              <Link to="/testimony">
                Share Testimony <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </Button>
          </article>
        </div>

        <div className="intro-reveal mt-8 border-t border-gold/20 pt-8 text-left sm:flex sm:items-center sm:gap-6" style={{ animationDelay: "670ms" }}>
          <div className="sm:flex-1">
            <h2 className="font-display uppercase text-2xl mb-2">Get the Wholeword App</h2>
            <p className="text-sm text-secondary-foreground/70 mb-6 sm:mb-0">Keep up with upcoming events and watch every session live.</p>
          </div>
            <div className="flex flex-col gap-3 sm:w-52 sm:shrink-0">
              <a href="https://play.google.com/store/apps/details?id=com.wholewordapp.godhouse&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-background text-foreground px-4 py-2.5 hover:bg-gold transition-colors">
                <PlayIcon /><span className="leading-tight"><span className="block text-[10px] uppercase tracking-wider opacity-70">Get it on</span><span className="font-heading font-bold">Google Play</span></span>
              </a>
              <a href="https://apps.apple.com/se/app/wholeword-app/id6756170057?l=en-GB&platform=vision" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-background text-foreground px-4 py-2.5 hover:bg-gold transition-colors">
                <AppleIcon /><span className="leading-tight"><span className="block text-[10px] uppercase tracking-wider opacity-70">Download on the</span><span className="font-heading font-bold">App Store</span></span>
              </a>
            </div>
        </div>
      </section>
    </main>
  );
};

export default RegistrationSuccess;
