import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Bug,
  BugOff,
  Building2,
  ChevronRight,
  CircleCheckBig,
  Clock3,
  Handshake,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Rat,
  SearchCheck,
  ShieldCheck,
  Star,
} from "lucide-react";

// Editable business data block
const businessName = "Absolute Pest Control";
const address = "109 Wentworth Rd, Strathfield NSW (Sydney)";
const phone = "0485 907 979";
const email = "info@absolutepestservices.com.au";
const websiteDomainForDemo = "absolutepestcontrol-sydney.com";
const primaryLocationCoords: [number, number] = [-33.880841, 151.096227];
const googleMapsLink =
  "https://www.google.com/maps/place/Absolute+Pest+Control/@-33.8475151,150.8844073,12z/data=!4m6!3m5!1s0x6b12bb96a0da01ad:0x8362daa6fe8b8683!8m2!3d-33.880841!4d151.096227!16s%2Fg%2F11m5crmhc8?entry=ttu&g_ep=EgoyMDI2MDMwMS4xIKXMDSoASAFQAw%3D%3D";

const services = [
  {
    title: "General Pest Control",
    description:
      "Comprehensive home and business pest treatment plans tailored for Sydney conditions.",
    icon: ShieldCheck,
    imageUrl:
      "https://images.pexels.com/photos/19789837/pexels-photo-19789837.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Termite Inspections & Treatments",
    description:
      "Detailed termite checks, moisture risk identification, and targeted barrier protection.",
    icon: SearchCheck,
    imageUrl:
      "https://images.pexels.com/photos/32497163/pexels-photo-32497163.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Cockroaches & Ants",
    description:
      "Fast elimination with practical prevention guidance to keep kitchens and living areas clear.",
    icon: Bug,
    imageUrl:
      "https://images.pexels.com/photos/13968131/pexels-photo-13968131.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Spiders",
    description:
      "External perimeter and interior treatments to reduce spider activity and nesting points.",
    icon: BugOff,
    imageUrl:
      "https://images.pexels.com/photos/7578862/pexels-photo-7578862.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Rodents",
    description:
      "Safe baiting and entry-point management for effective rodent control and monitoring.",
    icon: Rat,
    imageUrl:
      "https://images.pexels.com/photos/32055757/pexels-photo-32055757.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    title: "Bees & Wasps (Relocation/Removal)",
    description:
      "Responsible nest relocation or removal, balancing safety with environmental care.",
    icon: Leaf,
    imageUrl:
      "https://images.pexels.com/photos/4099261/pexels-photo-4099261.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    suburb: "Burwood",
    rating: 5,
    text: "Booked mid-week and they arrived on time, explained every step, and our ant issue was resolved straight away.",
  },
  {
    name: "Jason T.",
    suburb: "Parramatta",
    rating: 4.9,
    text: "Very professional termite inspection report. Clear photos, honest advice, and no pressure on add-ons.",
  },
  {
    name: "Emily R.",
    suburb: "Strathfield",
    rating: 5,
    text: "Friendly technician and super tidy work. Felt comfortable with the pet-safe treatment options.",
  },
  {
    name: "Mark D.",
    suburb: "Five Dock",
    rating: 4.8,
    text: "Great communication from booking to follow-up. Pricing was upfront and exactly as quoted.",
  },
  {
    name: "Priya K.",
    suburb: "Ashfield",
    rating: 5,
    text: "We use them for our cafe and home. Reliable scheduling and practical prevention advice every time.",
  },
  {
    name: "Daniel L.",
    suburb: "Homebush",
    rating: 4.9,
    text: "Quick response for a wasp nest near the entry. Problem handled safely the same day.",
  },
];

const galleryImages = [
  {
    src: "https://images.pexels.com/photos/35303785/pexels-photo-35303785.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Technician in uniform inspecting property exterior",
  },
  {
    src: "https://images.pexels.com/photos/32497163/pexels-photo-32497163.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Technician inspecting exterior access points around a home",
  },
  {
    src: "https://images.pexels.com/photos/5996911/pexels-photo-5996911.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Clean family kitchen environment",
  },
  {
    src: "https://images.pexels.com/photos/4487490/pexels-photo-4487490.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Branded service vehicle parked near residential property",
  },
  {
    src: "https://images.pexels.com/photos/5177211/pexels-photo-5177211.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Sydney suburban home exterior",
  },
  {
    src: "https://images.pexels.com/photos/4099261/pexels-photo-4099261.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Technician preparing safe treatment equipment",
  },
  {
    src: "https://images.pexels.com/photos/6169140/pexels-photo-6169140.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Technician unloading tools from service vehicle",
  },
  {
    src: "https://images.pexels.com/photos/7705354/pexels-photo-7705354.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Family home interior maintained after treatment",
  },
];

const serviceAreas = [
  "Strathfield",
  "Burwood",
  "Homebush",
  "Ashfield",
  "Concord",
  "Five Dock",
  "Parramatta",
  "Sydney CBD",
  "Inner West",
  "Eastern Suburbs",
  "North Shore",
  "Western Sydney",
];

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#areas", label: "Areas" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

const benefits = [
  {
    title: "Local Sydney technicians",
    description: "Experienced locals who understand common pest pressure by season and suburb.",
    icon: MapPin,
  },
  {
    title: "Clear communication and honest advice",
    description: "Plain-language recommendations and transparent scope before any work begins.",
    icon: Handshake,
  },
  {
    title: "Safe treatments and tidy work",
    description: "Family and pet-aware options with careful application and clean-up.",
    icon: BadgeCheck,
  },
  {
    title: "Long-lasting results",
    description: "Practical prevention guidance alongside treatment to reduce repeat issues.",
    icon: CircleCheckBig,
  },
  {
    title: "Residential + commercial",
    description: "Reliable support for homes, strata properties, retail sites, and offices.",
    icon: Building2,
  },
];

const faqs = [
  {
    question: "Do you offer termite inspections?",
    answer:
      "Yes. We provide visual and risk-focused termite inspections, then recommend treatment options if needed.",
  },
  {
    question: "Are treatments safe for pets and kids?",
    answer:
      "We use approved products and explain any short-term safety steps clearly before and after treatment.",
  },
  {
    question: "How long does a treatment take?",
    answer:
      "Most standard residential treatments take around 45 to 90 minutes, depending on property size and pest type.",
  },
  {
    question: "Do you provide warranty or follow-up?",
    answer:
      "Yes. Follow-up support depends on service type, and we outline coverage in your quote before booking.",
  },
  {
    question: "What should I do before the technician arrives?",
    answer:
      "We usually ask for clear access to skirting areas, under-sink spaces, and external perimeter points.",
  },
  {
    question: "Do you service strata and commercial sites?",
    answer:
      "Absolutely. We work with strata managers, landlords, and business operators across Sydney.",
  },
];

const trustBadges = [
  { label: "Same-week bookings", icon: Clock3 },
  { label: "Licensed & insured", icon: ShieldCheck },
  { label: "Upfront pricing", icon: Star },
];

const heroImage =
  "https://images.pexels.com/photos/35303785/pexels-photo-35303785.jpeg?auto=compress&cs=tinysrgb&w=1800";
const aboutImage =
  "https://images.pexels.com/photos/35918709/pexels-photo-35918709.jpeg?auto=compress&cs=tinysrgb&w=1800";

export default function HomePage() {
  const phoneHref = `tel:${phone.replace(/\s+/g, "")}`;
  const emailHref = `mailto:${email}`;
  const demoUrl = `https://${websiteDomainForDemo}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${primaryLocationCoords[0]},${primaryLocationCoords[1]}&z=14&output=embed`;

  return (
    <div className="bg-[linear-gradient(160deg,#f8f9f7_0%,#ffffff_40%,#f4f1eb_100%)] text-slate-800">
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-200">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg leading-tight text-slate-900">{businessName}</p>
                <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Sydney Pest Specialists</p>
              </div>
            </a>

            <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-slate-900">
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:bg-slate-700"
            >
              Get a Quote
              <ChevronRight className="h-4 w-4" />
            </a>
          </div>

          <nav className="mt-4 flex gap-5 overflow-x-auto pb-1 text-sm font-medium text-slate-600 lg:hidden">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="whitespace-nowrap transition hover:text-slate-900">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:pb-24 lg:pt-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
              <SparklineIcon />
              Trusted Local Team in Sydney
            </span>
            <h1 className="font-display mt-6 text-4xl leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Fast, Safe Pest Control Across Sydney
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
              Reliable local technicians for homes and businesses, with quick response times, practical advice, and
              family and pet-safe treatment options.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-500"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <Link
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Book Inspection
              </Link>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              Demo domain: <Link href={demoUrl}>{websiteDomainForDemo}</Link>
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {trustBadges.map((badge) => (
                <div
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm"
                >
                  <badge.icon className="h-4 w-4 text-emerald-600" />
                  {badge.label}
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-up animation-delay-150 rounded-3xl border border-slate-200/70 bg-white p-3 shadow-2xl shadow-slate-200/70">
            <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
              <Image
                src={heroImage}
                alt="Pest control technician inspecting a home exterior"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            overline="Services"
            title="Targeted Pest Solutions for Homes and Businesses"
            description="From routine treatments to specialist termite and rodent services, every job is carried out with care and clear communication."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/60"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <div className="relative h-16 w-24 overflow-hidden rounded-xl border border-slate-200">
                    <Image
                      src={service.imageUrl}
                      alt={`${service.title} service thumbnail`}
                      fill
                      className="object-cover"
                      sizes="160px"
                    />
                  </div>
                </div>
                <h3 className="mt-4 font-display text-xl text-slate-900">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            overline="Why Choose Us"
            title="Professional Service with a Practical Local Approach"
            description="We focus on doing the job properly the first time and helping you prevent issues long-term."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="animate-fade-up rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <benefit.icon className="h-5 w-5 text-emerald-700" />
                <h3 className="mt-3 font-display text-lg text-slate-900">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            overline="Testimonials"
            title="What Sydney Clients Say"
            description="Consistent feedback from homeowners and business clients across the Inner West and beyond."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((review, index) => (
              <article
                key={`${review.name}-${review.suburb}`}
                className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="flex items-center justify-between">
                  <p className="font-display text-lg text-slate-900">{review.name}</p>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                    {review.rating.toFixed(1)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{review.suburb}</p>
                <div className="mt-3 flex gap-1 text-amber-500" aria-label={`Rated ${review.rating} out of 5`}>
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{review.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            overline="Gallery"
            title="Recent Work Across Sydney"
            description="A quick look at inspections, treatments, and preventive work in residential and commercial spaces."
          />

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryImages.map((image, index) => (
              <figure
                key={image.src}
                className="animate-fade-up relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md shadow-slate-200/60"
                style={{ animationDelay: `${index * 55}ms` }}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </figure>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8">
          <div className="animate-fade-up relative aspect-[5/4] overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60">
            <div className="relative h-full w-full overflow-hidden rounded-[1.15rem]">
              <Image
                src={aboutImage}
                alt="Local pest control team working across Sydney"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>

          <div className="animate-fade-up animation-delay-100">
            <SectionHeading
              overline="About"
              title="Local Team, Reliable Outcomes"
              description={`${businessName} supports households and businesses across Sydney with dependable service, safe treatment practices, and prevention strategies that last.`}
            />
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              We believe quality pest control should feel straightforward: quick communication, clear recommendations,
              and work delivered with respect for your property.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Whether you need a one-off treatment or ongoing management, our focus stays the same - reliability,
              safety, and long-term prevention.
            </p>
          </div>
        </section>

        <section id="areas" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/60">
              <h2 className="font-display text-3xl text-slate-900">Areas We Cover</h2>
              <p className="mt-3 max-w-lg text-slate-600">
                We service key suburbs across Sydney with responsive scheduling for homes, strata, and business sites.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="animate-fade-up animation-delay-120 rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/60">
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <iframe
                  title="Absolute Pest Control service area map"
                  src={mapEmbedUrl}
                  className="h-[360px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="p-4">
                <Link
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  <MapPin className="h-4 w-4" />
                  Get Directions
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <SectionHeading
            overline="FAQ"
            title="Common Questions"
            description="Helpful answers before your booking. If you need a quick response, call us directly."
          />

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <summary className="cursor-pointer list-none font-display text-lg text-slate-900">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 pb-20 pt-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/50">
              <h2 className="font-display text-3xl text-slate-900">Contact</h2>
              <p className="mt-3 text-slate-600">Prefer a quick quote? Call and we&apos;ll help right away.</p>

              <div className="mt-6 space-y-4 text-sm">
                <p className="flex items-start gap-3 text-slate-700">
                  <Phone className="mt-0.5 h-4 w-4 text-emerald-600" />
                  <a href={phoneHref} className="hover:text-slate-900">
                    {phone}
                  </a>
                </p>
                <p className="flex items-start gap-3 text-slate-700">
                  <Mail className="mt-0.5 h-4 w-4 text-emerald-600" />
                  <a href={emailHref} className="hover:text-slate-900">
                    {email}
                  </a>
                </p>
                <p className="flex items-start gap-3 text-slate-700">
                  <MapPin className="mt-0.5 h-4 w-4 text-emerald-600" />
                  <span>{address}</span>
                </p>
              </div>

              <Link
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400"
              >
                Book Online
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <form className="animate-fade-up animation-delay-120 rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/50">
              <h3 className="font-display text-2xl text-slate-900">Request a Quote</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 outline-none ring-emerald-500 transition focus:border-emerald-500 focus:ring"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700">
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 outline-none ring-emerald-500 transition focus:border-emerald-500 focus:ring"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Email
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 outline-none ring-emerald-500 transition focus:border-emerald-500 focus:ring"
                  />
                </label>
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Message
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 outline-none ring-emerald-500 transition focus:border-emerald-500 focus:ring"
                  />
                </label>
              </div>
              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-500"
              >
                Get a Quote
                <ChevronRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/90">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr] lg:px-8">
          <div>
            <p className="font-display text-lg text-slate-900">{businessName}</p>
            <p className="mt-2 text-sm text-slate-600">Professional pest control services across Sydney suburbs.</p>
            <p className="mt-3 text-sm text-slate-500">Service Area: Inner West, CBD, North Shore, Eastern & Western Sydney</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Quick Links</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-slate-900">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Contact</p>
            <ul className="mt-3 space-y-1 text-sm text-slate-600">
              <li>
                <a href={phoneHref} className="hover:text-slate-900">
                  {phone}
                </a>
              </li>
              <li>
                <a href={emailHref} className="hover:text-slate-900">
                  {email}
                </a>
              </li>
              <li>{address}</li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Google Maps"
                className="rounded-full border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <MapPin className="h-4 w-4" />
              </a>
              <a
                href={phoneHref}
                aria-label="Call us"
                className="rounded-full border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={emailHref}
                aria-label="Email us"
                className="rounded-full border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {businessName}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function SectionHeading({
  overline,
  title,
  description,
}: {
  overline: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-3xl animate-fade-up">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">{overline}</p>
      <h2 className="font-display mt-3 text-3xl tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}

function SparklineIcon() {
  return (
    <span aria-hidden="true" className="text-emerald-700">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 17 9 11l4 4 8-8" />
      </svg>
    </span>
  );
}
