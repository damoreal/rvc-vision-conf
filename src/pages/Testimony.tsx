import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { CheckCircle2, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import manifestArt from "@/assets/manifestation.webp";

const schema = z.object({
  fullName: z.string().trim().min(1, "Enter your full name").max(100),
  anonymous: z.boolean(),
  phone: z.string().trim().max(20).refine((v) => !v || v.replace(/\D/g, "").length >= 10, "Enter a valid phone number").optional(),
  email: z.string().trim().email("Enter a valid email address").max(254),
  testimony: z.string().trim().min(20, "Please share a little more (at least 20 characters)").max(5000, "Keep it under 5000 characters"),
  mediaLink: z.string().trim().max(500).refine((v) => !v || /^https:\/\/\S+$/i.test(v), "Paste a full link starting with https://").optional(),
  permission: z.literal(true, { errorMap: () => ({ message: "Please grant permission to continue" }) }),
});
type Values = z.infer<typeof schema>;

const Testimony = () => {
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { fullName: "", anonymous: false, phone: "", email: "", testimony: "", mediaLink: "", permission: false as unknown as true },
  });

  async function onSubmit(values: Values) {
    setError("");
    try {
      const res = await fetch("/api/send-testimony", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot.current?.value ?? "", startedAt: startedAt.current }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "We could not send your testimony. Please try again.");
      }
      setSent(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "We could not send your testimony. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="relative bg-ink overflow-hidden pt-28 pb-16">
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div className="absolute inset-0 flex items-start justify-center overflow-hidden"><img src={manifestArt} alt="" className="shrink-0 w-[max(100%,48rem)] aspect-square object-cover opacity-80 ken-burns [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" /></div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/25 to-ink/90" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-gold/10 rounded-full blur-3xl breathe-gold"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gold font-heading font-bold text-xs tracking-[0.3em] uppercase mb-4">Past &amp; Present Conferences</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              My <span className="font-display tracking-wide text-gold text-glow-gold">RVC</span> Testimony
            </h1>
            <p className="text-white/75 max-w-xl mx-auto mb-6">Every testimony is a sign of His manifestation. Share what the Lord has done for you through RVC.</p>
            <div className="h-1 w-24 bg-gradient-gold mx-auto rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-card border border-border rounded-3xl p-8 md:p-10 shadow-lg">
            {sent ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-14 h-14 text-gold mx-auto mb-4" />
                <h2 className="font-serif text-2xl font-bold mb-3">Thank you! Your testimony has been received.</h2>
                <p className="text-muted-foreground mb-8">
                  If you have any supporting documents, medical reports or photos you could not link, feel free to email them directly to{" "}
                  <a href="mailto:rvc@godhouse.org" className="text-primary font-semibold underline">rvc@godhouse.org</a> along with your name.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild><Link to="/">Back to Home</Link></Button>
                  <Button asChild variant="outline"><Link to="/invite">Create an Invite</Link></Button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="font-serif text-2xl font-bold mb-2">Share Your Testimony</h2>
                <div className="h-1 w-16 bg-gradient-gold rounded-full mb-8"></div>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                    <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] w-px h-px opacity-0" />

                    <FormField control={form.control} name="fullName" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name *</FormLabel>
                        <FormControl><Input placeholder="John Doe" autoComplete="name" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="anonymous" render={({ field }) => (
                      <FormItem className="flex items-start gap-3 space-y-0 -mt-3">
                        <FormControl><Checkbox checked={field.value} onCheckedChange={(v) => field.onChange(v === true)} /></FormControl>
                        <FormLabel className="font-normal text-sm leading-snug">Share as anonymous — please don't mention my name publicly</FormLabel>
                      </FormItem>
                    )} />

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl><Input type="email" autoComplete="email" placeholder="john.doe@example.com" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone No (optional)</FormLabel>
                          <FormControl><Input type="tel" autoComplete="tel" placeholder="+234 XXX XXX XXXX" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <FormField control={form.control} name="testimony" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Testimony *</FormLabel>
                        <FormControl><Textarea rows={8} placeholder="Tell us what God did for you — which RVC, what happened, and how your life has changed." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="mediaLink" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Supporting Photos or Documents (optional)</FormLabel>
                        <FormControl><Input type="url" inputMode="url" placeholder="Paste a Google Drive, Google Photos, Dropbox or iCloud link" {...field} /></FormControl>
                        <div className="rounded-xl bg-gold/10 border border-gold/30 p-4 text-sm text-muted-foreground space-y-2">
                          <p className="flex items-center gap-2 font-semibold text-foreground"><Link2 className="w-4 h-4 text-gold" /> How to share files</p>
                          <ol className="list-decimal pl-5 space-y-1">
                            <li>Upload your photos, medical reports or documents to Google Drive, Google Photos, Dropbox or iCloud.</li>
                            <li>Set sharing to <strong>"Anyone with the link can view"</strong>.</li>
                            <li>Copy the link and paste it above.</li>
                          </ol>
                          <p>Prefer email? Leave this blank and send your files to <a href="mailto:rvc@godhouse.org" className="text-primary font-semibold underline">rvc@godhouse.org</a> with your name.</p>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="permission" render={({ field }) => (
                      <FormItem>
                        <div className="flex items-start gap-3">
                          <FormControl><Checkbox checked={field.value === true} onCheckedChange={(v) => field.onChange(v === true)} /></FormControl>
                          <FormLabel className="font-normal text-sm leading-snug">
                            I permit The Godhouse Centre to share this testimony during conference services, online broadcasts or publications to encourage others. *
                          </FormLabel>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )} />

                    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

                    <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? "Sending..." : "Submit Testimony"}
                    </Button>
                  </form>
                </Form>
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Testimony;
