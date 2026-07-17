"use client";

import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Facebook,
  FileUp,
  Hammer,
  Instagram,
  MapPin,
  Menu,
  Moon,
  Phone,
  Ruler,
  Shirt,
  Sofa,
  Sparkles,
  Sun,
  Truck,
  Tv,
  Wand2,
  X
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { useTheme } from "next-themes";

import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/brand-logo";

type BasicItem = { title: string; text: string };
type ProjectText = { title: string; category: string };
type Review = { rating: string; quote: string; name: string };
type FaqItem = { q: string; a: string };

const images = {
  hero: "/projects/forma-project-13.webp",
  kitchen: "/projects/forma-project-15.webp",
  wardrobe: "/projects/forma-project-19.webp",
  tv: "/projects/forma-project-17.webp",
  bedroom: "/projects/forma-project-16.webp",
  furniture: "/projects/forma-project-04.webp",
  before: "/projects/forma-project-14.webp",
  after: "/projects/forma-project-21.webp"
};

const serviceVisuals = [
  { icon: Sparkles, image: images.kitchen },
  { icon: Shirt, image: images.wardrobe },
  { icon: Tv, image: images.tv },
  { icon: BedDouble, image: images.bedroom },
  { icon: Sofa, image: images.furniture }
];

const projectVisuals = [
  { image: images.kitchen, span: "md:row-span-2" },
  { image: images.wardrobe, span: "" },
  { image: images.tv, span: "" },
  { image: "/projects/forma-project-20.webp", span: "md:row-span-2" },
  { image: images.furniture, span: "" },
  { image: "/projects/forma-project-18.webp", span: "" }
];

const galleryImages = [
  [1, 1200, 1600], [2, 1200, 1600], [3, 540, 960], [4, 1600, 1200],
  [5, 1600, 1200], [6, 721, 1600], [7, 1200, 1600], [8, 1200, 1600],
  [9, 1600, 1200], [10, 1200, 1600], [11, 768, 1024], [12, 1600, 1200],
  [13, 4000, 3000], [14, 1200, 1600], [15, 1200, 1600], [16, 1200, 1600],
  [17, 1200, 1600], [18, 1600, 1200], [19, 1600, 1200], [20, 1200, 1600],
  [21, 1600, 1200], [22, 1200, 1600]
] as const;

const reasonIcons = [Ruler, Sparkles, Hammer, Wand2, Check, Truck];

const materialImages = [
  "/projects/forma-project-11.webp",
  "/projects/forma-project-12.webp",
  "/projects/forma-project-03.webp",
  "/projects/forma-project-22.webp",
  "/projects/forma-project-10.webp"
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0 }
};

function SectionHeader({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-oak">{eyebrow}</p>
      <h2 className="font-serif text-4xl font-medium leading-[1.03] md:text-6xl">{title}</h2>
      {text ? <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-foreground/62">{text}</p> : null}
    </motion.div>
  );
}

export function HomePage() {
  const t = useTranslations();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.28], [0, 110]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState(t.raw("projects.filters")[0] as string);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [beforeAfter, setBeforeAfter] = useState(52);
  const { theme, setTheme } = useTheme();

  const services = (t.raw("services.items") as BasicItem[]).map((item, index) => ({
    ...item,
    ...serviceVisuals[index]
  }));
  const projects = (t.raw("projects.items") as ProjectText[]).map((item, index) => ({
    ...item,
    ...projectVisuals[index]
  }));
  const filters = t.raw("projects.filters") as string[];
  const allFilter = filters[0];
  const reasons = (t.raw("why.items") as string[]).map((title, index) => ({
    title,
    icon: reasonIcons[index]
  }));

  const filteredProjects = useMemo(
    () => (filter === allFilter ? projects : projects.filter((project) => project.category === filter)),
    [allFilter, filter, projects]
  );

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <motion.div className="fixed left-0 top-0 z-[70] h-0.5 origin-left bg-oak" style={{ scaleX: scrollYProgress }} />
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} theme={theme} setTheme={setTheme} />

      <section id="home" className="relative isolate min-h-screen overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Image src={images.hero} alt={t("hero.imageAlt")} fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/68 via-black/28 to-black/10" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/20 via-transparent to-black/34" />
        <div className="relative z-20 flex min-h-screen items-center px-5 pt-24 sm:px-8 lg:px-12">
          <motion.div className="max-w-5xl text-white" initial={false}>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.32em] text-white/70">{t("hero.eyebrow")}</p>
            <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[0.98] sm:text-7xl lg:text-8xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/78">{t("hero.subtitle")}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="bg-white text-foreground hover:bg-white/88">
                <Link href="#quote">
                  {t("hero.primary")} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="secondary" className="border-white/30 bg-white/10 text-white hover:bg-white hover:text-foreground">
                <Link href="#projects">{t("hero.secondary")}</Link>
              </Button>
            </div>
          </motion.div>
          <motion.a
            href="#services"
            aria-label={t("hero.scroll")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-8 left-1/2 hidden h-12 w-px bg-white/55 md:block"
          />
        </div>
      </section>

      <section id="services" className="bg-background px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <SectionHeader eyebrow={t("services.eyebrow")} title={t("services.title")} text={t("services.text")} />
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-5">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="group overflow-hidden border border-border bg-background"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={service.image} alt={service.title} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <service.icon className="mb-5 size-5 text-oak" />
                <h3 className="text-lg font-medium">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-foreground/58">{service.text}</p>
                <Link href="#quote" className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                  {t("services.cta")} <ArrowRight className="size-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-muted px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <SectionHeader eyebrow={t("projects.eyebrow")} title={t("projects.title")} />
        <div className="mx-auto mb-8 flex max-w-7xl flex-wrap items-center justify-center gap-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition",
                filter === item ? "border-foreground bg-foreground text-background" : "border-border bg-background/50 hover:border-foreground/40"
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <motion.div layout className="mx-auto grid max-w-7xl auto-rows-[280px] gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const originalIndex = projects.findIndex((item) => item.title === project.title);
              return (
                <motion.button
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  whileHover={{ scale: 0.985 }}
                  onClick={() => setActiveProject(originalIndex)}
                  className={cn("group relative overflow-hidden bg-foreground text-left", project.span)}
                >
                  <Image src={project.image} alt={project.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-90" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/62">{project.category}</p>
                    <h3 className="mt-2 text-2xl font-medium">{project.title}</h3>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      <section className="bg-background px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <SectionHeader eyebrow={t("gallery.eyebrow")} title={t("gallery.title")} text={t("gallery.text")} />
        <div className="mx-auto columns-2 max-w-7xl gap-3 md:columns-3 md:gap-5">
          {galleryImages.map(([number, width, height], index) => (
            <motion.figure
              key={number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.05 }}
              className="group relative mb-3 break-inside-avoid overflow-hidden bg-muted md:mb-5"
            >
              <Image
                src={`/projects/forma-project-${String(number).padStart(2, "0")}.webp`}
                alt={`${t("gallery.imageAlt")} ${number}`}
                width={width}
                height={height}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.025]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-10 text-white transition duration-300 group-hover:translate-y-0">
                <span className="text-xs uppercase tracking-[0.2em]">Forma Mobilje</span>
                <span className="text-xs text-white/65">{String(number).padStart(2, "0")}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section id="about" className="bg-background px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-oak">{t("why.eyebrow")}</p>
            <h2 className="font-serif text-4xl font-medium leading-[1.05] md:text-6xl">{t("why.title")}</h2>
            <p className="mt-6 max-w-xl leading-8 text-foreground/62">{t("why.text")}</p>
          </motion.div>
          <div className="grid gap-px overflow-hidden bg-border md:grid-cols-2">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                className="bg-background p-7"
              >
                <reason.icon className="mb-8 size-6 text-oak" />
                <h3 className="text-lg font-medium">{reason.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection />
      <Testimonials />
      <BeforeAfter value={beforeAfter} setValue={setBeforeAfter} />
      <Materials />
      <Faq />
      <Footer />
      <FloatingWhatsApp />
      <ProjectDialog activeProject={activeProject} setActiveProject={setActiveProject} projects={projects} />
    </main>
  );
}

function Header({
  menuOpen,
  setMenuOpen,
  theme,
  setTheme
}: {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  theme?: string;
  setTheme: (theme: string) => void;
}) {
  const t = useTranslations("nav");
  const navItems = [
    { label: t("home"), href: "#home" },
    { label: t("kitchens"), href: "#services" },
    { label: t("wardrobes"), href: "#services" },
    { label: t("projects"), href: "#projects" },
    { label: t("about"), href: "#about" },
    { label: t("contact"), href: "#contact" }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/72 px-5 backdrop-blur-xl sm:px-8 lg:px-12">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between">
        <Link href="#home" className="h-12 py-1" aria-label="Forma Mobilje — home">
          <BrandLogo className="h-full text-[14px]" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="text-sm text-foreground/68 transition hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            aria-label={t("toggleTheme")}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border transition hover:bg-muted"
          >
            <Sun className="size-4 dark:hidden" />
            <Moon className="hidden size-4 dark:block" />
          </button>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="#quote">{t("quote")}</Link>
          </Button>
          <button aria-label={t("openMenu")} onClick={() => setMenuOpen(true)} className="inline-flex size-10 items-center justify-center rounded-full border border-border md:hidden">
            <Menu className="size-4" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-background p-5 md:hidden">
            <div className="flex h-16 items-center justify-between">
              <BrandLogo className="h-11 text-[13px]" />
              <button aria-label={t("closeMenu")} onClick={() => setMenuOpen(false)} className="inline-flex size-10 items-center justify-center rounded-full border border-border">
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-16 grid gap-8">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="font-serif text-5xl">
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <div aria-label={t("language")} className="flex rounded-full border border-border p-1">
      {routing.locales.map((nextLocale) => (
        <Link
          key={nextLocale}
          href={pathname}
          locale={nextLocale}
          className={cn(
            "rounded-full px-3 py-1.5 text-xs font-medium uppercase transition",
            locale === nextLocale ? "bg-foreground text-background" : "text-foreground/58 hover:text-foreground"
          )}
        >
          {nextLocale}
        </Link>
      ))}
    </div>
  );
}

function QuoteSection() {
  const t = useTranslations("quote");
  const types = t.raw("types") as string[];

  return (
    <section id="quote" className="relative overflow-hidden bg-foreground px-5 py-24 text-background sm:px-8 lg:px-12 lg:py-32">
      <div className="absolute inset-0 opacity-15 noise" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-oak">{t("eyebrow")}</p>
          <h2 className="font-serif text-4xl font-medium leading-[1.03] md:text-6xl">{t("title")}</h2>
          <p className="mt-6 max-w-md leading-8 text-background/62">{t("text")}</p>
        </motion.div>
        <motion.form variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }} className="grid gap-7">
          <div className="grid gap-7 md:grid-cols-2">
            <Field label={t("name")}><Input placeholder={t("namePlaceholder")} /></Field>
            <Field label={t("phone")}><Input type="tel" placeholder={t("phonePlaceholder")} /></Field>
            <Field label={t("city")}><Input placeholder={t("cityPlaceholder")} /></Field>
            <Field label={t("projectType")}>
              <Select>
                <SelectTrigger><SelectValue placeholder={t("select")} /></SelectTrigger>
                <SelectContent>
                  {types.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label={t("upload")}>
            <label className="flex h-16 cursor-pointer items-center justify-between border-b border-background/20 text-sm text-background/60 transition hover:text-background">
              <span>{t("uploadText")}</span>
              <FileUp className="size-5" />
              <input type="file" className="sr-only" />
            </label>
          </Field>
          <Field label={t("message")}><Textarea placeholder={t("messagePlaceholder")} /></Field>
          <Button type="button" className="h-14 bg-background text-foreground hover:bg-background/90">
            {t("cta")} <ArrowRight />
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function Testimonials() {
  const t = useTranslations("testimonials");
  const items = t.raw("items") as Review[];

  return (
    <section className="bg-background px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <motion.article key={item.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.06 }} className="border border-border bg-muted p-7">
            <div className="mb-8 flex items-center gap-1 text-oak">{item.rating} <span className="text-xs tracking-[0.2em]">GOOGLE</span></div>
            <p className="min-h-32 text-xl leading-8">{item.quote}</p>
            <p className="mt-8 text-sm text-foreground/52">{item.name}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function BeforeAfter({ value, setValue }: { value: number; setValue: (value: number) => void }) {
  const t = useTranslations("beforeAfter");

  return (
    <section className="bg-muted px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />
      <div className="mx-auto max-w-6xl">
        <div className="relative aspect-[16/10] overflow-hidden bg-foreground">
          <Image src={images.before} alt={t("beforeAlt")} fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
            <Image src={images.after} alt={t("afterAlt")} fill sizes="100vw" className="object-cover" />
          </div>
          <div className="absolute inset-y-0 w-px bg-white" style={{ left: `${value}%` }} />
          <div className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground">{t("before")}</div>
          <div className="absolute bottom-5 right-5 rounded-full bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-foreground">{t("after")}</div>
        </div>
        <input aria-label={t("label")} type="range" min="10" max="90" value={value} onChange={(event) => setValue(Number(event.target.value))} className="mt-6 w-full accent-oak" />
      </div>
    </section>
  );
}

function Materials() {
  const t = useTranslations("materials");
  const materials = (t.raw("items") as BasicItem[]).map((item, index) => ({
    ...item,
    image: materialImages[index]
  }));

  return (
    <section className="bg-background px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-5">
        {materials.map((material, index) => (
          <motion.article key={material.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.05 }} className="overflow-hidden border border-border bg-background">
            <div className="relative aspect-square">
              <Image src={material.image} alt={material.title} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-medium">{material.title}</h3>
              <p className="mt-3 text-sm leading-6 text-foreground/58">{material.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const t = useTranslations("faq");
  const faqs = t.raw("items") as FaqItem[];

  return (
    <section className="bg-muted px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader eyebrow={t("eyebrow")} title={t("title")} />
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((item, index) => (
            <AccordionItem key={item.q} value={`item-${index}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Footer() {
  const t = useTranslations("footer");

  return (
    <footer id="contact" className="bg-foreground px-5 py-16 text-background sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <BrandLogo inverse className="h-16 text-[18px]" />
          <p className="mt-4 max-w-sm leading-7 text-background/58">{t("text")}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-background/45">{t("contact")}</p><a href="tel:+38345687650" className="flex items-center gap-2"><Phone className="size-4" /> +383 45 687 650</a><p className="mt-3 flex items-center gap-2"><MapPin className="size-4" /> {t("location")}</p></div>
          <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-background/45">{t("social")}</p><a href="https://www.instagram.com/mobiljeforma" target="_blank" rel="noreferrer" className="flex items-center gap-2"><Instagram className="size-4" /> Instagram</a><a href="https://www.facebook.com/formamobilje" target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2"><Facebook className="size-4" /> Facebook</a></div>
          <div><p className="mb-3 text-xs uppercase tracking-[0.2em] text-background/45">{t("hours")}</p><p className="flex items-center gap-2"><Clock className="size-4" /> {t("days")}</p><p className="mt-3">09:00-18:00</p></div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl overflow-hidden border border-background/10">
        <iframe
          title={t("mapTitle")}
          src="https://www.google.com/maps?q=Rruga%20Abedin%20Sogojeva%2C%20Pristina%2C%20Kosovo%2010000&output=embed"
          className="h-72 w-full grayscale"
          loading="lazy"
        />
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  const t = useTranslations("footer");

  return (
    <Link
      href="https://wa.me/38345687650"
      aria-label={t("whatsapp")}
      className="fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-foreground text-background shadow-2xl transition hover:scale-105"
    >
      <Phone className="size-5" />
    </Link>
  );
}

function ProjectDialog({
  activeProject,
  setActiveProject,
  projects
}: {
  activeProject: number | null;
  setActiveProject: (value: number | null) => void;
  projects: Array<ProjectText & { image: string; span: string }>;
}) {
  const t = useTranslations("projects");
  const project = activeProject === null ? null : projects[activeProject];

  return (
    <Dialog.Root open={activeProject !== null} onOpenChange={(open) => !open && setActiveProject(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-4 z-[91] overflow-hidden bg-background outline-none md:inset-8">
          {project ? (
            <>
              <Dialog.Title className="sr-only">{project.title}</Dialog.Title>
              <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
              <div className="absolute bottom-0 left-0 p-6 text-white md:p-10">
                <p className="text-xs uppercase tracking-[0.22em] text-white/60">{project.category}</p>
                <h3 className="mt-2 font-serif text-4xl md:text-6xl">{project.title}</h3>
              </div>
              <button aria-label={t("close")} onClick={() => setActiveProject(null)} className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full bg-white text-foreground">
                <X className="size-5" />
              </button>
              <button aria-label={t("previous")} onClick={() => setActiveProject((activeProject! + projects.length - 1) % projects.length)} className="absolute left-5 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-foreground">
                <ChevronLeft className="size-5" />
              </button>
              <button aria-label={t("next")} onClick={() => setActiveProject((activeProject! + 1) % projects.length)} className="absolute right-5 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-foreground">
                <ChevronRight className="size-5" />
              </button>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
