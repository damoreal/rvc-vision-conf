import { Link } from "react-router-dom";
import { ArrowUpRight, ImagePlus, MessageSquareHeart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Participation = () => (
  <section id="participate" className="bg-secondary py-14 text-secondary-foreground sm:py-20">
    <div className="container mx-auto px-5">
      <div className="mb-10 text-center">
        <p className="mb-3 font-heading text-xs font-bold uppercase tracking-[0.2em] text-gold">Your RVC story</p>
        <h2 className="font-serif text-3xl font-bold sm:text-4xl">Be part of RVC</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <article className="flex flex-col rounded-lg border border-gold/25 bg-ink/35 p-6 sm:p-8">
          <ImagePlus className="mb-6 h-8 w-8 text-gold" aria-hidden="true" />
          <h3 className="mb-3 font-serif text-2xl font-semibold">I am RVC-bound</h3>
          <p className="mb-7 max-w-md leading-relaxed text-secondary-foreground/80">Let your friends know you’re coming. Make your own RVC invite with your photo and share the anticipation.</p>
          <Button asChild className="mt-auto self-start rounded-full bg-gold font-heading font-bold text-gold-foreground hover:bg-gold-light">
            <Link to="/invite">Create Invite <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </article>
        <article className="flex flex-col rounded-lg border border-accent/50 bg-emerald-deep p-6 sm:p-8">
          <MessageSquareHeart className="mb-6 h-8 w-8 text-gold" aria-hidden="true" />
          <h3 className="mb-3 font-serif text-2xl font-semibold">My RVC Testimony</h3>
          <p className="mb-7 max-w-md leading-relaxed text-secondary-foreground/80">What has God done in your life through RVC? Share your testimony from a past or present conference with our team.</p>
          <Button asChild className="mt-auto self-start rounded-full bg-accent font-heading font-bold text-accent-foreground hover:bg-accent/85">
            <Link to="/testimony">Share Testimony <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
          </Button>
        </article>
      </div>
    </div>
  </section>
);

export default Participation;