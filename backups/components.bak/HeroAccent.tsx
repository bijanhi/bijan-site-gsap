'use client';

import { motion } from 'framer-motion';
import HeroAccent from '@/components/HeroAccent';
import {
  ArrowRight,
  Mail,
  Calendar,
  PenTool,
  Layout,
  TrendingUp,
  Linkedin,
  Twitter,
  Inbox,
  FileText,
  PlayCircle,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const NAVY = '#0a2540';
const ORANGE = '#ff6a00';

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <Hero />
      <Trust />
      <Services />
      <Proof />
      <Process />
      <CTA />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-slate-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl" style={{ background: NAVY }} />
          <span className="font-serif text-lg tracking-tight" style={{ color: NAVY }}>
            Bijan Izadi
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#services" className="hover:opacity-70">Services</a>
          <a href="#proof" className="hover:opacity-70">Proof</a>
          <a href="#process" className="hover:opacity-70">Process</a>
          <a href="#cta" className="hover:opacity-70">Contact</a>
          <BookingButton size="sm" />
        </nav>
        <div className="md:hidden">
          <BookingButton size="sm" />
        </div>
      </div>
    </header>
  );
}

function BookingButton({ size = 'default' }: { size?: 'sm' | 'default' }) {
  return (
    <Button asChild size={size} className="rounded-2xl shadow-sm" style={{ background: ORANGE }}>
      <a href="https://atbijan.com/booking" target="_blank" rel="noreferrer">
        Book a call <ArrowRight className="ml-1 h-4 w-4" />
      </a>
    </Button>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden border-b border-slate-200"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f7f9fc 100%)' }}
    >
      <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT COLUMN */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight" style={{ color: NAVY }}>
            I turn founders into names people recognize.
          </h1>
          <p className="mt-5 text-slate-700 text-lg">
            I’m your content whisperer. Custom words that fill your feeds, inbox, and pipeline with the right attention.
            Simple. Personal. Built to sell.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookingButton />
            <Button asChild variant="outline" className="rounded-2xl">
              <a href="mailto:hello@atbijan.com">
                <Mail className="mr-2 h-4 w-4" />
                Email me
              </a>
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" /> B2B services, $1M+ revenue
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" /> Newsletter + LinkedIn + Email
            </span>
          </div>
        </motion.div>

        {/* RIGHT COLUMN — GSAP accent + card (clean layout) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="flex items-center justify-end gap-8 md:gap-10">
            {/* Fixed-size accent so it doesn't squash the card */}
            <div className="hidden md:block shrink-0 w-[160px]">
              <HeroAccent />
            </div>

            {/* Constrained card */}
            <div className="relative w-full max-w-[420px] rounded-2xl shadow-sm bg-slate-100 overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(600px 220px at 30% 30%, ${ORANGE}15, transparent),
                               radial-gradient(600px 220px at 80% 70%, ${NAVY}12, transparent)`,
                }}
              />
              <div className="relative p-4 sm:p-5 md:p-6">
                <Card className="rounded-2xl border-none shadow-md">
                  <CardHeader>
                    <CardTitle className="text-base">Signature Deliverables</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-3 text-sm">
                    <Chip icon={<FileText className="h-4 w-4" />} label="Weekly newsletter" />
                    <Chip icon={<Linkedin className="h-4 w-4" />} label="LinkedIn + X posts" />
                    <Chip icon={<Inbox className="h-4 w-4" />} label="Email campaigns" />
                    <Chip icon={<Layout className="h-4 w-4" />} label="Opt-in + landing pages" />
                    <Chip icon={<PlayCircle className="h-4 w-4" />} label="YouTube community posts" />
                    <Chip icon={<PenTool className="h-4 w-4" />} label="VSL scripting" />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 bg-white">
      {icon}
      <span>{label}</span>
    </div>
  );
}

function Trust() {
  return (
    <section className="py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center text-sm text-slate-600">Trusted by operators who value clear words and clean systems</div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-6 opacity-80">
          <LogoBox text="Skool" />
          <LogoBox text="GHL" />
          <LogoBox text="YouTube" />
          <LogoBox text="LinkedIn" />
          <LogoBox text="Newsletter" />
        </div>
      </div>
    </section>
  );
}

function LogoBox({ text }: { text: string }) {
  return <div className="rounded-2xl border border-slate-200 px-4 py-6 text-center text-slate-700 bg-white">{text}</div>;
}

function Services() {
  const items = [
    { icon: <FileText className="h-6 w-6" />, title: 'Newsletters that get read', desc: 'Conversation first. Clear value. A single CTA. Sent on time.' },
    { icon: <Linkedin className="h-6 w-6" />, title: 'Founder LinkedIn + X', desc: 'Short lines. Real stories. Authority by repetition.' },
    { icon: <Inbox className="h-6 w-6" />, title: 'Lifecycle email', desc: 'Opt-in to sale. Clean HTML. Segments that make sense.' },
    { icon: <Layout className="h-6 w-6" />, title: 'Opt-ins and pages', desc: 'Friction-light landing pages that collect and convert.' },
    { icon: <PlayCircle className="h-6 w-6" />, title: 'YouTube community posts', desc: 'Keep viewers warm with useful notes and links.' },
    { icon: <PenTool className="h-6 w-6" />, title: 'VSL scripting', desc: 'Simple script. Clear hook. No fluff.' },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl" style={{ color: NAVY }}>
            Services for operators who want momentum
          </h2>
          <p className="mt-3 text-slate-700">
            I write for growing B2B service businesses doing $1M+ a year. We pick the channels that matter and publish like
            clockwork.
          </p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <Card key={i} className="rounded-2xl hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl p-2" style={{ background: `${ORANGE}12` }}>
                    {it.icon}
                  </div>
                  <CardTitle className="text-lg">{it.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-slate-700">{it.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proof() {
  const bullets = [
    'Grew coaching pipeline with weekly bulletin-style newsletter',
    'Wrote HTML email templates in GHL with strong deliverability',
    'Positioned founders as the go-to voice in their niche',
  ];

  return (
    <section id="proof" className="py-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-serif text-3xl" style={{ color: NAVY }}>
            Proof you can feel
          </h2>
          <p className="mt-3 text-slate-700">Results show up in replies, booked calls, and cleaner systems. That is the goal of every piece I ship.</p>
          <ul className="mt-6 space-y-3 text-slate-800">
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <Star className="mt-1 h-5 w-5" style={{ color: ORANGE }} />
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Card className="rounded-2xl border-slate-200">
            <CardHeader>
              <CardTitle>Kind words</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Testimonial name="Jackson" role="Coaching + Ads" text="The weekly emails and posts turned into calls on the calendar. Clean, simple, consistent." />
              <Testimonial name="Isabella" role="Creator + Coach" text="Clear writing I can stand behind. Made publishing feel easy." />
              <Testimonial name="Brendan" role="Founder" text="Our list woke up. The system to send and track was the win." />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Testimonial({ name, role, text }: { name: string; role: string; text: string }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 bg-white">
      <p className="text-slate-800">“{text}”</p>
      <div className="mt-3 text-sm text-slate-600">
        — {name}, {role}
      </div>
    </div>
  );
}

function Process() {
  const steps = [
    { title: 'Call', desc: 'We meet. You talk. I listen. We set simple goals.', icon: <Calendar className="h-5 w-5" /> },
    { title: 'Plan', desc: 'Channels, cadence, voice. Clear deliverables.', icon: <Layout className="h-5 w-5" /> },
    { title: 'Publish', desc: 'Drafts inside your stack. Sent on schedule.', icon: <FileText className="h-5 w-5" /> },
    { title: 'Measure', desc: 'Replies, clicks, booked calls. We adjust.', icon: <TrendingUp className="h-5 w-5" /> },
  ];

  return (
    <section id="process" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="font-serif text-3xl" style={{ color: NAVY }}>
          How we work
        </h2>
        <div className="mt-10 grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl p-2" style={{ background: `${NAVY}0f` }}>
                    {s.icon}
                  </div>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="text-slate-700">{s.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="cta" className="py-20">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl" style={{ color: NAVY }}>
          Ready to make your name carry weight?
        </h2>
        <p className="mt-3 text-slate-700">If you run a real business and want clean, consistent publishing, let’s talk.</p>
        <div className="mt-6 flex justify-center gap-3">
          <BookingButton />
          <Button asChild variant="outline" className="rounded-2xl">
            <a href="https://www.skool.com/ghostwriting" target="_blank" rel="noreferrer">
              See my community
            </a>
          </Button>
        </div>
        <form action="mailto:hello@atbijan.com" className="mt-8 max-w-md mx-auto flex gap-2">
          <Input placeholder="Your email" className="rounded-2xl" />
          <Button type="submit" className="rounded-2xl" style={{ background: ORANGE }}>
            Say hello
          </Button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} Bijan Izadi</div>
        <div className="flex items-center gap-4 text-sm">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:opacity-70 inline-flex items-center gap-1">
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:opacity-70 inline-flex items-center gap-1">
            <Twitter className="h-4 w-4" /> X
          </a>
          <a href="mailto:hello@atbijan.com" className="hover:opacity-70 inline-flex items-center gap-1">
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </div>
    </footer>
  );
}
