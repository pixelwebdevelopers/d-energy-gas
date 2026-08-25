import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading, SectionLabel } from "@/components/site/Section";
import { MapPin, Mail, Phone, Clock, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: "Office Address",
    lines: [
      "C.S No: 1466/2-B 1st floor Akbar Shopping centre,",
      "Resham Gali Larkana, Sindh, Pakistan",
    ],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@denergygas.com", "For commercial supply and partnerships"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["+92 123 456789", "Monday – Saturday, 9:00 AM – 6:00 PM"],
  },
  {
    icon: Clock,
    title: "Plant Location",
    lines: ["Deh Bunguldero, N55 Larkana Ratodero Road", "Indus Highway Larkana, Sindh, Pakistan"],
  },
];

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | D-Energy Gas — Get in Touch" },
      {
        name: "description",
        content:
          "Contact Data Energy (Private) Limited for enquiries about LPG supply, partnerships, careers and more.",
      },
      { property: "og:title", content: "Contact Us | D-Energy Gas" },
      {
        property: "og:description",
        content:
          "Reach out to our team for LPG supply enquiries, partnerships and career opportunities.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Start a Conversation"
        description="Whether you're a potential partner, customer, regulator or future team member — we'd like to hear from you."
      />

      {/* Contact Info Cards */}
      <section className="section">
        <div className="container-x">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACT_INFO.map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 80} className="card-premium group p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-navy-foreground transition-colors group-hover:bg-accent">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-navy">{c.title}</h3>
                <div className="mt-2 space-y-1">
                  {c.lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section bg-surface">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-20">
          <Reveal>
            <SectionLabel index="01">Send a Message</SectionLabel>
            <SectionHeading>Get in Touch</SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Fill in the form and our team will get back to you within 2 business days. For urgent
              matters, please contact us directly by phone.
            </p>

            {submitted ? (
              <div className="mt-10 rounded-2xl border border-accent/40 bg-accent/5 p-8 text-center">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Send className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy">Message Sent</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Thank you for reaching out. We'll review your message and respond within 2
                  business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    <option>General Enquiry</option>
                    <option>LPG Supply & Distribution</option>
                    <option>Partnership Opportunity</option>
                    <option>Career / Employment</option>
                    <option>Safety & Compliance</option>
                    <option>Media & Press</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="How can we help?"
                    className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
                >
                  Send Message
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </Reveal>

          {/* Map / Location */}
          <Reveal delay={120}>
            <SectionLabel index="02">Our Location</SectionLabel>
            <SectionHeading>Where to Find Us</SectionHeading>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Our LPG Storage and Bottling Plant is being developed in Larkana, Sindh — a strategic
              location for serving the energy needs of the region.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <div className="surface-navy relative flex aspect-[4/3] items-center justify-center">
                <div className="grid-pattern absolute inset-0 opacity-20" aria-hidden="true" />
                <div className="relative text-center px-6">
                  <MapPin className="mx-auto h-10 w-10 text-accent" />
                  <p className="mt-4 font-display text-xl font-bold text-white">Larkana, Sindh</p>
                  <p className="mt-2 text-sm text-white/60">Pakistan</p>
                </div>
              </div>
              <div className="bg-card p-6 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-navy">Corporate Head Office</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    C.S No: 1466/2-B 1st floor Akbar Shopping centre, Resham Gali Larkana, Sindh,
                    Pakistan
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-navy">LPG Storage & Bottling Plant</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Deh Bunguldero, N55 Larkana Ratodero Road, Indus Highway Larkana, Sindh,
                    Pakistan
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
