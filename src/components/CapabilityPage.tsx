import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import ContactCtaForm from "@/components/ContactCtaForm";
import FaqSection from "@/components/FaqSection";
import Layout from "@/components/Layout";
import { FadeIn } from "@/components/Animations";

type CapabilityItem = {
  title?: string;
  text?: string;
};

type CapabilitySection = {
  label: string;
  line1: string;
  line2: string;
  intro: string[];
  listLead?: string;
  items?: CapabilityItem[];
  outro?: string[];
  stats?: { value: string; label: string }[];
  quality?: boolean;
  qualityDesign?: "feature-cards";
  visual?: {
    title: string;
    description: string;
    highlights: string[];
    image?: { src: string; alt: string };
  };
  process?: {
    steps: { icon: LucideIcon; label: string }[];
    caption: string;
  };
  headingAside?: boolean;
  twoColumnItems?: boolean;
  ctaOnLeft?: boolean;
};

export type CapabilityPageData = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  breadcrumb: string;
  eyebrow: string;
  h1Line1: string;
  h1Line2: string;
  subtitle: string;
  heroParagraphs: string[];
  heroCards: { icon: LucideIcon; title: string; text: string }[];
  sections: CapabilitySection[];
  sectionIcons: LucideIcon[][];
  qualityIcons: LucideIcon[];
  faqs: { question: string; answer: string }[];
};

const formatCopy = (copy: string) =>
  copy.split(/(\*\*.*?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );

const qualityLabels = [
  "Dimensional inspection",
  "Material traceability",
  "Inspection documentation",
  "Global manufacturing support",
];

const cardBase =
  "rounded-2xl border border-foreground/10 bg-background shadow-[var(--shadow-ambient)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary";

const CapabilityPage = ({ data }: { data: CapabilityPageData }) => {
  const canonicalUrl = `https://wlvtec.com${data.path}/`;

  return (
    <Layout>
      <Helmet>
        <title>{data.metaTitle}</title>
        <meta name="description" content={data.metaDescription} />
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://wlvtec.com/" },
              {
                "@type": "ListItem",
                position: 2,
                name: data.breadcrumb,
                item: canonicalUrl,
              },
            ],
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: data.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          })}
        </script>
      </Helmet>

      <section className="section-dark relative overflow-hidden py-16 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--secondary-foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--secondary-foreground)) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rotate-45 border border-primary/25" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rotate-45 border border-primary/20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <FadeIn>
            <div className="numbered-label mb-6">
              <span className="num">01</span> {data.eyebrow}
            </div>
            <h1 className="mb-6 text-3xl font-extrabold leading-[1.1] tracking-tight md:text-4xl lg:text-5xl">
              {data.h1Line1} <span className="block text-primary">{data.h1Line2}</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="mb-6 text-xl font-semibold text-secondary-foreground">{data.subtitle}</p>
            {data.heroParagraphs.map((paragraph) => (
              <p key={paragraph} className="mb-4 text-lg leading-relaxed text-secondary-foreground/65 last:mb-0">
                {formatCopy(paragraph)}
              </p>
            ))}
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="relative lg:ml-auto lg:max-w-[500px]">
              <svg
                className="absolute left-0 top-0 hidden lg:block"
                width="60"
                height="372"
                viewBox="0 0 60 372"
                fill="none"
                aria-hidden="true"
              >
                <path d="M6 42 C50 110 50 262 6 330" stroke="hsl(var(--primary))" strokeWidth="1.5" />
                {[[6, 42], [36, 138], [36, 234], [6, 330]].map(([x, y], index) => (
                  <circle key={index} cx={x} cy={y} r="5" fill="hsl(var(--primary))" />
                ))}
              </svg>
              <div className="flex flex-col gap-3">
              {data.heroCards.map(({ icon: Icon, title, text }, index) => (
                <div
                  key={title}
                  className={`flex min-h-[84px] items-center gap-4 rounded-[44px] border border-secondary-foreground/10 bg-secondary-foreground/[0.05] pr-6 ${
                    index === 1 || index === 2 ? "lg:ml-[78px]" : "lg:ml-[48px]"
                  }`}
                >
                  <span className="flex h-[84px] w-[84px] shrink-0 items-center justify-center rounded-full border border-secondary-foreground/15 bg-secondary-foreground/[0.08]">
                    <Icon size={32} strokeWidth={1.6} className="text-secondary-foreground" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 py-2">
                    <h2 className="text-sm font-bold uppercase tracking-wide">{title}</h2>
                    <p className="mt-0.5 text-sm leading-snug text-secondary-foreground/60">{text}</p>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {data.sections.map((section, sectionIndex) => (
        <section
          key={section.label}
          className={`relative overflow-hidden py-16 lg:py-20 ${sectionIndex % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-24 h-72 w-72 rounded-full border border-primary/10 ${
              sectionIndex % 2 === 0 ? "-right-24" : "-left-24"
            }`}
          />
          <div className="mx-auto max-w-7xl px-6">
            {!section.headingAside && <FadeIn>
              <div className="numbered-label mb-6">
                <span className="num">{String(sectionIndex + 2).padStart(2, "0")}</span> {section.label}
              </div>
              <h2 className="heading-section mb-6">
                {section.line1} <span className="block text-primary">{section.line2}</span>
              </h2>
              <div className="divider-gold mb-8" />
            </FadeIn>}

            <div className={`grid items-start gap-10 lg:grid-cols-2 lg:gap-16 ${section.headingAside ? "lg:grid-cols-[1.1fr_0.9fr]" : ""} ${(sectionIndex % 2 === 1 || section.ctaOnLeft) && !section.headingAside ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <FadeIn className="space-y-5">
                {section.headingAside && (
                  <>
                    <div className="numbered-label mb-6">
                      <span className="num">{String(sectionIndex + 2).padStart(2, "0")}</span> {section.label}
                    </div>
                    <h2 className="heading-section text-[clamp(2rem,3.2vw,2.5rem)]">
                      {section.line1} <span className="block text-primary">{section.line2}</span>
                    </h2>
                    <div className="divider-gold mb-8" />
                  </>
                )}
                {section.intro.map((paragraph) => (
                  <p key={paragraph} className="leading-relaxed text-muted-foreground">
                    {formatCopy(paragraph)}
                  </p>
                ))}
                {section.outro?.map((paragraph) => (
                  <p key={paragraph} className="leading-relaxed text-muted-foreground">
                    {formatCopy(paragraph)}
                  </p>
                ))}
              </FadeIn>

              <FadeIn delay={0.12} className={section.headingAside ? "lg:pt-[72px]" : ""}>
                {section.items && (
                  <div>
                    {section.listLead && (
                      <p className="mb-5 text-sm font-bold uppercase tracking-wide text-foreground/75">
                        {section.listLead}
                      </p>
                    )}
                    <div className={`grid gap-3 ${section.items.length > 3 && (!section.headingAside || section.twoColumnItems) ? "sm:grid-cols-2" : ""}`}>
                      {section.items.map((item, index) => {
                        const Icon = data.sectionIcons[sectionIndex]?.[index];
                        const itemCount = section.items?.length ?? 0;
                        const fullWidthLastItem =
                          (!section.headingAside || section.twoColumnItems) &&
                          itemCount > 3 &&
                          itemCount % 2 === 1 &&
                          index === itemCount - 1;
                        return (
                          <div
                            key={`${item.title ?? item.text}-${index}`}
                            className={`${cardBase} flex items-center gap-4 p-5 ${
                              fullWidthLastItem ? "sm:col-span-2" : ""
                            }`}
                          >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-foreground/75">
                              {Icon ? <Icon size={22} strokeWidth={1.75} /> : (
                                <span className="text-sm font-extrabold text-primary">{String(index + 1).padStart(2, "0")}</span>
                              )}
                            </span>
                            <div>
                              {item.title && <h3 className="mb-1 font-bold">{item.title}</h3>}
                              {item.text && <p className="text-sm leading-relaxed text-muted-foreground">{formatCopy(item.text)}</p>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {section.stats && (
                  <div className="mt-8 mb-5 grid grid-cols-2 gap-3">
                    {section.stats.map((stat) => (
                      <div key={stat.label} className="rounded-2xl bg-secondary p-5 text-center text-secondary-foreground">
                        <span className="block text-4xl font-extrabold text-primary">{stat.value}</span>
                        <span className="mt-2 block text-sm leading-relaxed text-secondary-foreground/70">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {section.visual && (
                  section.visual.image ? (
                    <div className={`${cardBase} overflow-hidden`}>
                      <div className="relative h-56 overflow-hidden sm:h-64">
                        <img
                          src={section.visual.image.src}
                          alt={section.visual.image.alt}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary/65 via-transparent to-transparent" />
                        <span className="absolute bottom-4 left-5 rounded-full border border-secondary-foreground/30 bg-secondary/75 px-4 py-2 text-xs font-bold uppercase tracking-wider text-secondary-foreground backdrop-blur-sm">
                          Precision tube forming
                        </span>
                      </div>
                      <div className="p-6 sm:p-7">
                        <span className="label-utility">Engineering inputs</span>
                        <h3 className="mt-2 text-xl font-bold">{section.visual.title}</h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{section.visual.description}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                          {section.visual.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-foreground/80"
                            >
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="relative overflow-hidden rounded-3xl bg-secondary p-7 text-secondary-foreground shadow-[var(--shadow-bold)] sm:p-9">
                      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-primary/20" />
                      <div className="relative">
                        <span className="label-utility !text-primary">Engineering inputs</span>
                        <h3 className="mt-3 text-2xl font-bold">{section.visual.title}</h3>
                        <p className="mt-3 leading-relaxed text-secondary-foreground/70">{section.visual.description}</p>
                        <div className="my-7 flex items-center gap-2" aria-hidden="true">
                          <span className="h-px flex-1 bg-primary/40" />
                          <span className="h-3 w-3 rounded-full border-2 border-primary" />
                          <span className="h-px flex-1 bg-primary/40" />
                          <span className="h-3 w-3 rounded-full border-2 border-primary" />
                          <span className="h-px flex-1 bg-primary/40" />
                          <span className="h-3 w-3 rounded-full border-2 border-primary" />
                        </div>
                        <ul className="grid gap-3 sm:grid-cols-2">
                          {section.visual.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-center gap-2 text-sm font-medium">
                              <Check size={16} className="shrink-0 text-primary" aria-hidden="true" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )
                )}

                {section.quality && (
                  <div className={section.qualityDesign === "feature-cards" ? "space-y-5" : "rounded-3xl border border-foreground/10 bg-background p-6 shadow-[var(--shadow-ambient)] sm:p-8"}>
                    <div className="mb-6">
                      <span className="label-utility">Quality assurance</span>
                      <h3 className="mt-2 text-xl font-bold">Confidence at every stage</h3>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {data.qualityIcons.map((Icon, index) => (
                        <div
                          key={qualityLabels[index] ?? index}
                          className={
                            section.qualityDesign === "feature-cards"
                              ? `${cardBase} flex min-h-[112px] items-center gap-4 p-4`
                              : "flex items-center gap-3 rounded-xl bg-muted/50 p-4"
                          }
                        >
                          <span className={section.qualityDesign === "feature-cards" ? "flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-foreground/75" : ""}>
                            <Icon
                              size={section.qualityDesign === "feature-cards" ? 28 : 22}
                              className={section.qualityDesign === "feature-cards" ? "" : "shrink-0 text-primary"}
                              aria-hidden="true"
                            />
                          </span>
                          <div>
                            <span className="text-sm font-semibold">{qualityLabels[index] ?? "Quality assurance"}</span>
                            {section.qualityDesign === "feature-cards" && (
                              <span className="mt-3 block h-1 w-9 rounded-full bg-primary" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.process && (
                  <div className="pt-2">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:flex sm:items-start sm:justify-between">
                      {section.process.steps.map(({ icon: Icon, label }, index) => (
                        <div
                          key={label}
                          className="relative flex min-w-0 flex-col items-center text-center sm:w-1/4"
                        >
                          <span
                            className={`flex h-20 w-20 items-center justify-center rounded-full border-2 p-1.5 ${
                              index === 0 ? "border-primary" : "border-primary/20"
                            }`}
                          >
                            <span
                              className={`flex h-full w-full items-center justify-center rounded-full ${
                                index === 0
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-primary/10 text-foreground/75"
                              }`}
                            >
                              <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
                            </span>
                          </span>
                          {index < section.process.steps.length - 1 && (
                            <span className="absolute left-[calc(50%+44px)] top-10 hidden w-[calc(100%-88px)] items-center justify-center sm:flex">
                              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                            </span>
                          )}
                          <span className="mt-4 text-base font-extrabold text-primary">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="mt-1 px-1 text-sm font-semibold leading-snug text-foreground/80">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mx-auto mt-7 grid max-w-lg grid-cols-[1fr_auto_1fr] items-center gap-3">
                      <span className="h-8 rounded-bl-2xl border-b border-l border-primary/60" />
                      <span className="max-w-[260px] rounded-lg bg-primary/15 px-4 py-3 text-center text-xs font-bold uppercase leading-snug tracking-wide sm:text-[13px]">
                        {section.process.caption}
                      </span>
                      <span className="h-8 rounded-br-2xl border-b border-r border-primary/60" />
                    </div>
                  </div>
                )}

                {!section.items && !section.stats && !section.quality && !section.visual && !section.process && (
                  <div className="relative overflow-hidden rounded-3xl bg-secondary p-7 text-secondary-foreground shadow-[var(--shadow-bold)] sm:p-9">
                    <div className="absolute -bottom-16 -right-12 h-48 w-48 rotate-45 border border-primary/20" />
                    <div className="relative">
                      <span className="label-utility !text-primary">Start a conversation</span>
                      <h3 className="mt-3 text-2xl font-bold">Let&apos;s discuss your requirements.</h3>
                      <p className="mt-3 leading-relaxed text-secondary-foreground/70">
                        Share your drawings, material specifications, and production needs with our team.
                      </p>
                      <Link
                        to="/contact"
                        className="btn-primary mt-6 inline-flex items-center gap-2 rounded-full"
                      >
                        Contact our team <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                )}
              </FadeIn>
            </div>
          </div>
        </section>
      ))}

      <FaqSection faqs={data.faqs} eyebrow={String(data.sections.length + 2).padStart(2, "0")} />
      <ContactCtaForm description={`Contact our team to discuss your ${data.eyebrow.toLowerCase()} requirements.`} />
    </Layout>
  );
};

export default CapabilityPage;
