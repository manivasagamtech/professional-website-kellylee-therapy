import React from "react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  HeartPulse,
  Instagram,
  Link as LinkIcon,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Waves
} from "lucide-react";
import { CONTACT, profile } from "./siteData";
import { useState } from "react";

const navItems = ["About", "Services", "Why Choose Me", "Testimonials", "FAQ", "Contact"];

function whatsappUrl(text = "Hello Kellylee Therapy, I would like to book a consultation.") {
  return `https://wa.me/${CONTACT.WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-moss">{eyebrow}</p>
      <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">{title}</h2>
      {children ? <p className="mt-5 text-base leading-8 text-graphite/75 md:text-lg">{children}</p> : null}
    </div>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-paper/82 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Kellylee Therapy home">
          <span className="grid size-10 place-items-center rounded-full bg-ink font-display text-lg text-paper shadow-glow">
            K
          </span>
          <span className="text-sm font-bold uppercase tracking-[0.22em] text-ink">Kellylee</span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
              className="text-sm font-medium text-graphite/72 transition hover:text-ink"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="#appointment"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-graphite focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
        >
          <CalendarCheck className="size-4" />
          <span className="hidden sm:inline">Book</span>
        </a>
      </nav>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-0 rounded-[3rem] border border-white/80 bg-white/58 shadow-soft backdrop-blur-md" />
      <div className="therapy-orbit absolute inset-8 rounded-full border border-moss/20" />
      <div className="therapy-orbit therapy-orbit-two absolute inset-16 rounded-full border border-clay/20" />
      <div className="absolute left-1/2 top-1/2 grid size-44 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-paper shadow-glow md:size-56">
        <div className="text-center">
          <p className="font-display text-6xl italic md:text-7xl">K</p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-paper/72">Therapy</p>
        </div>
      </div>
      <div className="floating-card left-0 top-12">
        <Waves className="size-5 text-moss" />
        <span>Nervous system + trauma integration</span>
      </div>
      <div className="floating-card bottom-14 right-0">
        <ShieldCheck className="size-5 text-moss" />
        <span>Trauma-informed</span>
      </div>
      <div className="absolute inset-x-8 bottom-8 hidden rounded-3xl bg-paper/86 p-5 shadow-soft backdrop-blur md:block">
        <div className="grid grid-cols-3 gap-3 text-center text-sm">
          {profile.visibleStats.map((stat) => (
            <span key={stat} className="rounded-2xl bg-white px-3 py-3 font-semibold text-graphite">
              {stat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[88vh] overflow-hidden pt-24 md:pt-28">
      <div className="aurora" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:pt-20">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-moss/20 bg-white/70 px-4 py-2 text-sm font-semibold text-graphite shadow-sm backdrop-blur">
            <Sparkles className="size-4 text-clay" />
            {profile.headline}
          </div>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] text-ink md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-graphite/78 md:text-xl">{profile.positioning}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-semibold text-paper transition hover:-translate-y-1 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              Book a Consultation
              <ArrowRight className="size-5" />
            </a>
            <a
              href={whatsappUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-moss/28 bg-white/70 px-7 py-4 text-base font-semibold text-ink transition hover:-translate-y-1 hover:border-moss hover:bg-white focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2"
            >
              <MessageCircle className="size-5" />
              Contact on WhatsApp
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-graphite/74">
            {profile.credentials.map((credential) => (
              <div key={credential} className="flex items-center gap-2 rounded-full bg-white/60 px-4 py-2.5 md:rounded-2xl md:py-3">
                <CheckCircle2 className="size-4 shrink-0 text-moss" />
                <span>{credential}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden md:block">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="rounded-[2rem] bg-ink p-8 text-paper shadow-soft">
          <HeartPulse className="mb-8 size-10 text-sage" />
          <p className="font-display text-3xl leading-tight">Therapy that goes beneath the surface.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {profile.focusAreas.map((area) => (
              <span key={area} className="rounded-full bg-white/10 px-4 py-2 text-sm text-paper/82">
                {area}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-moss">About</p>
          <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">A grounded space for trauma integration.</h2>
          <p className="mt-7 text-lg leading-9 text-graphite/78">{profile.shortBio}</p>
          <p className="mt-5 text-lg leading-9 text-graphite/78">{profile.approach}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {profile.brandStats.map((stat) => (
              <div key={stat} className="rounded-3xl border border-moss/14 bg-paper p-5 text-center">
                <p className="font-semibold text-ink">{stat}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Services" title="Focused support, clearly presented">
          Services are based on the visible profile focus areas. Placeholder offerings can be edited when Kellylee confirms the exact session formats.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {profile.services.map((service, index) => (
            <article
              key={service.title}
              className="group rounded-[1.75rem] border border-moss/12 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-soft"
            >
              <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-paper text-lg font-bold text-moss">
                0{index + 1}
              </div>
              <h3 className="text-xl font-bold text-ink">{service.title}</h3>
              <p className="mt-4 leading-7 text-graphite/72">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section id="why-choose-me" className="bg-ink py-24 text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-sage">Why Choose Me</p>
          <h2 className="font-display text-4xl font-semibold md:text-5xl">Trust cues without overclaiming.</h2>
          <p className="mt-6 text-lg leading-8 text-paper/72">
            The site keeps the language calm and evidence-aware, using only the details visible in the provided profile.
          </p>
        </div>
        <div className="grid gap-4">
          {profile.trustPoints.map((point) => (
            <div key={point} className="flex gap-4 rounded-3xl border border-white/10 bg-white/7 p-5">
              <CheckCircle2 className="mt-1 size-5 shrink-0 text-sage" />
              <p className="leading-7 text-paper/82">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppointmentForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    message: ""
  });

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const text = [
      "Hello Kellylee Therapy, I would like to book a consultation.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Preferred date: ${form.date}`,
      `Message: ${form.message}`
    ].join("\n");
    window.location.href = whatsappUrl(text);
  }

  return (
    <section id="appointment" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-moss">Appointment</p>
          <h2 className="font-display text-4xl font-semibold text-ink md:text-5xl">Book a Consultation</h2>
          <p className="mt-6 text-lg leading-8 text-graphite/76">
            Send your details through WhatsApp with a pre-filled message. The contact number is currently a placeholder and should be replaced before launch handoff.
          </p>
          <div className="mt-8 space-y-4 text-graphite/78">
            <p className="flex items-center gap-3">
              <Phone className="size-5 text-moss" />
              {CONTACT.PHONE_DISPLAY}
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-5 text-moss" />
              {CONTACT.EMAIL}
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="size-5 text-moss" />
              {CONTACT.LOCATION}
            </p>
          </div>
        </div>
        <form onSubmit={submit} className="rounded-[2rem] border border-moss/12 bg-paper p-5 shadow-soft md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="field">
              <span>Name</span>
              <input required value={form.name} onChange={(event) => update("name", event.target.value)} />
            </label>
            <label className="field">
              <span>Phone</span>
              <input required value={form.phone} onChange={(event) => update("phone", event.target.value)} />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" value={form.email} onChange={(event) => update("email", event.target.value)} />
            </label>
            <label className="field">
              <span>Preferred Date</span>
              <input type="date" value={form.date} onChange={(event) => update("date", event.target.value)} />
            </label>
            <label className="field md:col-span-2">
              <span>Message</span>
              <textarea rows="5" value={form.message} onChange={(event) => update("message", event.target.value)} />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-semibold text-paper transition hover:-translate-y-1 hover:shadow-glow focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2 md:w-auto"
          >
            Send on WhatsApp
            <MessageCircle className="size-5" />
          </button>
        </form>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Testimonials" title="Client words can be added later">
          No real testimonials were visible in the screenshots, so these cards are intentionally marked as editable placeholders.
        </SectionHeading>
        <div className="grid gap-5 md:grid-cols-3">
          {profile.testimonials.map((quote, index) => (
            <article key={index} className="rounded-[1.75rem] bg-white p-7 shadow-sm">
              <p className="text-lg leading-8 text-graphite/78">"{quote}"</p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-moss">Placeholder</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="Common questions" />
        <div className="space-y-4">
          {profile.faqs.map((item) => (
            <details key={item.question} className="group rounded-3xl border border-moss/12 bg-paper p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-ink">
                {item.question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-moss transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-7 text-graphite/72">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="rounded-[2.5rem] bg-ink p-8 text-paper shadow-soft md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-sage">Contact</p>
              <h2 className="font-display text-4xl font-semibold md:text-5xl">Start with a simple message.</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-paper/72">
                For the public profile link, use the visible Linktree. Direct phone, email, and service area can be replaced when confirmed.
              </p>
            </div>
            <div className="grid gap-4">
              <a className="contact-link" href={CONTACT.LINKTREE} target="_blank" rel="noreferrer">
                <LinkIcon className="size-5" />
                linktr.ee/innatesupport
              </a>
              <a className="contact-link" href={CONTACT.INSTAGRAM} target="_blank" rel="noreferrer">
                <Instagram className="size-5" />
                @kellylee.therapy
              </a>
              <a className="contact-link" href={whatsappUrl()}>
                <MessageCircle className="size-5" />
                Contact on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-moss/12 bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="font-display text-2xl font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-graphite/68">{profile.headline}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-graphite/70">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(" ", "-")}`} className="hover:text-ink">
              {item}
            </a>
          ))}
        </div>
        <p className="text-sm text-graphite/60">Copyright {new Date().getFullYear()} Kellylee Therapy</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <AppointmentForm />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
