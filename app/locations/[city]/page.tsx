import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTASection from "@/components/cta/CTASection";
import { SERVICES } from "@/lib/constants";
import { MapPin, ArrowRight, Phone } from "lucide-react";

const CITIES: Record<
  string,
  {
    name: string;
    region: string;
    intro: string;
    localFocus: string;
  }
> = {
  mumbai: {
    name: "Mumbai",
    region: "Maharashtra",
    intro:
      "As India's commercial capital, Mumbai brands face intense digital competition. ELEVATE05 helps startups, D2C brands, and enterprises in Mumbai stand out with high-ROI Meta Ads, Google Ads, custom Next.js website development, and social media marketing.",
    localFocus:
      "From South Mumbai and Bandra-Kurla Complex (BKC) to Andheri, Powai, and Lower Parel, we engineer measurable digital growth systems tailored for Mumbai's fast-paced market.",
  },
  pune: {
    name: "Pune",
    region: "Maharashtra",
    intro:
      "Pune's thriving IT, SaaS, real estate, education, and manufacturing ecosystem demands modern digital marketing. ELEVATE05 delivers conversion-focused website development, Google Ads lead generation, Meta Ads, and local SEO for businesses across Pune.",
    localFocus:
      "Serving businesses in Baner, Hinjewadi, Koregaon Park, Kothrud, Viman Nagar, Wakad, and Pimpri-Chinchwad (PCMC) with full-funnel digital growth strategies.",
  },
  satara: {
    name: "Satara",
    region: "Maharashtra",
    intro:
      "Growing businesses in Satara are rapidly shifting online to capture regional and national customers. ELEVATE05 empowers brands, clinics, educational institutes, and retail businesses in Satara with affordable, high-impact website development, Google Business Profile ranking, and social media marketing.",
    localFocus:
      "Whether you are based in Satara city, Karad, Wai, Phaltan, or Mahabaleshwar, we help you dominate local Google Maps searches and generate consistent daily leads.",
  },
  kolhapur: {
    name: "Kolhapur",
    region: "Maharashtra",
    intro:
      "Kolhapur is a powerhouse of manufacturing, healthcare, hospitality, and retail. ELEVATE05 partners with ambitious businesses in Kolhapur to build modern websites, run targeted Facebook and Instagram Meta Ads, and rank #1 on Google Search and Maps.",
    localFocus:
      "From Rajarampuri and Shahupuri to Shiroli MIDC and Gokul Shirgaon, we turn local business credibility into scalable digital revenue.",
  },
  nashik: {
    name: "Nashik",
    region: "Maharashtra",
    intro:
      "ELEVATE05 provides complete digital marketing, Google Ads, Meta Ads, and custom website development services in Nashik to help wineries, real estate developers, clinics, and D2C brands scale.",
    localFocus:
      "Serving College Road, Gangapur Road, Satpur, and Ambad MIDC with measurable lead generation and brand building.",
  },
  nagpur: {
    name: "Nagpur",
    region: "Maharashtra",
    intro:
      "Businesses in Nagpur trust ELEVATE05 for performance marketing, search engine optimization, custom websites, and mobile app development built for measurable ROI.",
    localFocus:
      "Helping Central India's fastest-growing enterprises in Dharampeth, Civil Lines, and MIHAN capture high-intent customers online.",
  },
  thane: {
    name: "Thane",
    region: "Maharashtra",
    intro:
      "ELEVATE05 helps businesses in Thane capture high-intent local and MMR-wide customers through Google Ads, Meta Ads, social media marketing, and fast Next.js websites.",
    localFocus:
      "Serving Ghodbunder Road, Vartak Nagar, Majiwada, and Wagle Estate with conversion-driven digital campaigns.",
  },
  "navi-mumbai": {
    name: "Navi Mumbai",
    region: "Maharashtra",
    intro:
      "From Vashi and Nerul to Kharghar and Belapur, ELEVATE05 delivers performance-driven digital marketing, website development, and local SEO for Navi Mumbai businesses.",
    localFocus:
      "Engineered for B2B companies, healthcare clinics, real estate, and retail brands across Navi Mumbai.",
  },
  sangli: {
    name: "Sangli",
    region: "Maharashtra",
    intro:
      "ELEVATE05 helps businesses in Sangli and Miraj build a strong digital presence with modern websites, Google Business Profile optimization, and targeted social media ads.",
    localFocus:
      "Driving qualified inquiries and brand authority across Sangli, Miraj, and Kupwad.",
  },
  solapur: {
    name: "Solapur",
    region: "Maharashtra",
    intro:
      "ELEVATE05 partners with textile, manufacturing, healthcare, and retail businesses in Solapur to generate leads through Google Ads, Meta Ads, and custom websites.",
    localFocus:
      "Helping Solapur businesses expand beyond local boundaries into state and national markets.",
  },
  "chhatrapati-sambhajinagar": {
    name: "Chhatrapati Sambhajinagar",
    region: "Maharashtra",
    intro:
      "ELEVATE05 delivers strategic digital marketing, website development, and performance advertising for industrial, tourism, and commercial brands in Chhatrapati Sambhajinagar (Aurangabad).",
    localFocus:
      "Serving Waluj MIDC, Chikalthana, and city-center businesses with high-ROI digital systems.",
  },
  maharashtra: {
    name: "Maharashtra",
    region: "India",
    intro:
      "ELEVATE05 is a full-service digital marketing agency and website development company serving businesses across Maharashtra—including Mumbai, Pune, Satara, Kolhapur, Nashik, Nagpur, Thane, Navi Mumbai, Sangli, Solapur, and Chhatrapati Sambhajinagar.",
    localFocus:
      "We combine creative brand strategy, performance Meta & Google Ads, and high-speed Next.js web engineering to help Maharashtra businesses scale predictably.",
  },
};

export function generateStaticParams() {
  return Object.keys(CITIES).map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const info = CITIES[city];
  if (!info) return { title: "Location Not Found" };

  return {
    title: `Digital Marketing Agency in ${info.name} | Website Development & Ads`,
    description: `Looking for the best digital marketing agency in ${info.name}, ${info.region}? ELEVATE05 offers Meta Ads, Google Ads, social media marketing, website development, app development, and local SEO in ${info.name}.`,
    keywords: [
      `digital marketing agency in ${info.name}`,
      `website development company in ${info.name}`,
      `Meta ads agency ${info.name}`,
      `Google ads agency ${info.name}`,
      `social media marketing in ${info.name}`,
      `Google Business Profile optimization ${info.name}`,
      `best digital marketing company ${info.name} Maharashtra`,
      "ELEVATE05",
    ],
    alternates: { canonical: `/locations/${city}` },
    openGraph: {
      title: `Digital Marketing & Website Development in ${info.name} | ELEVATE05`,
      description: info.intro,
      url: `/locations/${city}`,
    },
  };
}

export default async function LocationPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const info = CITIES[city];
  if (!info) notFound();

  return (
    <main className="flex-1 w-full flex flex-col bg-[#07080C]">
      <PageHero
        eyebrow={`SERVING ${info.name.toUpperCase()}, ${info.region.toUpperCase()}`}
        title={
          <>
            Digital Marketing &amp; Web Growth in{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #FFF1C5 0%, #F59E0B 50%, #FF5A36 100%)",
              }}
            >
              {info.name}.
            </span>
          </>
        }
        description={info.intro}
      >
        <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
          <Link href="/contact" tabIndex={-1}>
            <button className="btn-bronze-outline px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest">
              <span>Book Free Consultation</span>
            </button>
          </Link>
          <a
            href="tel:+917030265985"
            className="px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#FDE68A] border border-white/10 hover:border-[#F59E0B]/40 transition-all bg-white/[0.02] inline-flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+91 7030265985</span>
          </a>
        </div>
      </PageHero>

      <section className="py-16 md:py-24 border-b border-white/[0.06] bg-[#0A0C13]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#11141E] border border-[#F59E0B]/25">
                <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span className="text-[11px] font-mono font-bold tracking-widest text-[#FDE68A] uppercase">
                  Local Market Expertise
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#F3F5F9] leading-tight">
                Helping {info.name} Businesses Dominate Online
              </h2>
              <p className="text-[#9DA6BA] leading-relaxed text-base">
                {info.localFocus}
              </p>
              <p className="text-[#8E97A8] leading-relaxed text-sm md:text-base">
                Whether you need a high-converting custom website, targeted Meta
                Ads (Facebook &amp; Instagram), high-intent Google Ads, local
                Google Business Profile ranking, or full social media
                management in {info.name}, ELEVATE05 builds measurable growth
                systems tailored to your business goals.
              </p>
            </div>

            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="p-6 rounded-2xl bg-[#07080C] border border-white/[0.08] hover:border-[#F59E0B]/40 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F3F5F9] group-hover:text-[#FDE68A] transition-colors mb-2">
                      {service.title} in {info.name}
                    </h3>
                    <p className="text-xs text-[#9DA6BA] leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#F59E0B] uppercase tracking-wider">
                    <span>Explore Service</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-white/[0.06]">
            <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-[#FDE68A] uppercase mb-5">
              Serving All Major Cities Across Maharashtra
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {Object.entries(CITIES).map(([slug, c]) => (
                <Link
                  key={slug}
                  href={`/locations/${slug}`}
                  className={`px-4 py-2 rounded-full text-xs font-mono border transition-all ${
                    slug === city
                      ? "bg-[#F59E0B]/15 border-[#F59E0B] text-[#FDE68A]"
                      : "bg-[#07080C] border-white/[0.08] text-[#9DA6BA] hover:text-[#F3F5F9] hover:border-[#F59E0B]/40"
                  }`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
