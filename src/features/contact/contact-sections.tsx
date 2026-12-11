import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { contact, socials } from "@/content/site";
import { contactCopy } from "@/content/contact";
import { ContactForm } from "./contact-form";
import { KochiClock } from "./kochi-clock";

function ContactCard() {
  return (
    <aside
      className="theme-maroon bg-bg text-fg rounded-card p-7 lg:sticky lg:top-28 lg:p-9"
      aria-label="Contact details"
    >
      <p className="eyebrow text-muted mb-6">{contactCopy.side.eyebrow}</p>
      <h2 className="type-h3 max-w-sm">{contactCopy.side.title}</h2>
      <div className="border-line mt-10 space-y-7 border-t pt-7">
        <div>
          <p className="eyebrow text-muted mb-2">{contactCopy.ui.email}</p>
          <a
            href={`mailto:${contact.email}`}
            className="text-lg font-medium break-all underline underline-offset-4"
          >
            {contact.email}
          </a>
        </div>
        <div>
          <p className="eyebrow text-muted mb-2">{contactCopy.ui.phone}</p>
          <p className="text-lg font-medium">{contact.phone}</p>
        </div>
        <div>
          <p className="eyebrow text-muted mb-2">{contactCopy.ui.address}</p>
          <address className="text-lg font-medium not-italic">
            {contactCopy.side.locationLabel}
            <br />
            <span className="text-muted text-sm">{contact.location}</span>
          </address>
        </div>
      </div>
      <div className="mt-8">
        <KochiClock />
      </div>
      <div className="border-line mt-8 border-t pt-7">
        <p className="eyebrow text-muted mb-4">{contactCopy.ui.social}</p>
        <ul className="flex flex-wrap gap-5">
          {socials.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm underline underline-offset-4"
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">
                  {contactCopy.ui.placeholderLink}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="text-muted mt-8 text-xs">
        {contactCopy.side.pendingDetails}
      </p>
    </aside>
  );
}

function ContactFaq() {
  return (
    <section
      className="border-line mt-24 border-t pt-16"
      aria-labelledby="contact-faq-title"
    >
      <p className="eyebrow text-accent mb-5">{contactCopy.faq.eyebrow}</p>
      <h2 id="contact-faq-title" className="type-h2">
        {contactCopy.faq.title}
      </h2>
      <div className="border-line mt-10 border-b">
        {contactCopy.faq.items.map((item) => (
          <details
            key={item.question}
            className="group border-line border-t py-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-medium marker:hidden">
              {item.question}
              <span
                aria-hidden="true"
                className="text-accent text-2xl transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="text-muted max-w-2xl pt-4 leading-relaxed">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ContactSections({
  initialService,
  initialTopic,
}: {
  initialService: string;
  initialTopic: string;
}) {
  return (
    <section className="theme-light bg-bg text-fg pt-44 pb-28 md:pt-52 md:pb-40">
      <Container className="grid gap-14 lg:grid-cols-11 lg:gap-16">
        <div className="min-w-0 lg:col-span-7">
          <p className="eyebrow text-accent mb-7">{contactCopy.eyebrow}</p>
          <h1 className="type-h1 max-w-4xl font-semibold">
            {contactCopy.title}
          </h1>
          <p className="type-lead text-muted mt-7 mb-16 max-w-2xl">
            {contactCopy.lead}
          </p>
          <ContactForm
            initialService={initialService}
            initialTopic={initialTopic}
          />
          <ContactFaq />
        </div>
        <div className="min-w-0 lg:col-span-4">
          <ContactCard />
        </div>
      </Container>
    </section>
  );
}
