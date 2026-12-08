"use client";

import { useState, useActionState, useEffect } from "react";
import Link from "next/link";
import { submitContact } from "@/app/actions/submitContact";

// ─── Services Data ──────────────────────────────────────────────────────────

const services = [
  {
    num: "01",
    icon: "manage_search",
    kicker: "Organic Search & Map Pack",
    title: "SEO Services in Los Angeles",
    href: "/services/seo-optimization",
    ctaText: "Explore LA SEO Services",
    desc: "We help you rank where LA buyers are searching. That means technical audits, Core Web Vitals fixes, Google Business Profile optimization, commercial keyword mapping, local citations and authoritative link building. SEO is the asset that lowers your cost per lead over time, because rankings keep working after the work is done.",
    image: "/WhatsApp Image 2026-11-18 at 2.07.11 PM.jpeg",
  },
  {
    num: "02",
    icon: "ads_click",
    kicker: "Google, Meta & LinkedIn Ads",
    title: "PPC & Paid Social Management",
    href: "/services/paid-advertising-services",
    ctaText: "Explore PPC Management",
    desc: "We build paid search, paid social and retargeting campaigns focused on ready-to-buy audiences. Expect proper conversion tracking, continuous creative testing, geo-targeting by LA neighborhood and ongoing ROAS optimization, so budget moves toward what converts.",
    image: "/WhatsApp Image 2026-11-18 at 2.06.36 PM.jpeg",
  },
  {
    num: "03",
    icon: "groups",
    kicker: "Outbound Decision-Maker Pipeline",
    title: "LinkedIn Outreach & B2B Lead Generation",
    href: "/services/linkedin-outreach-services",
    ctaText: "Explore B2B Lead Gen",
    desc: "For B2B companies, we define your ideal customer profile, verify contact data and run personalized multi-touch outreach to founders, executives and decision-makers in California and nationwide. The goal is qualified meetings on your calendar, not just connection requests.",
    image: "/WhatsApp Image 2026-11-18 at 2.07.01 PM.jpeg",
  },
  {
    num: "04",
    icon: "edit_note",
    kicker: "People-First Authority",
    title: "Content Marketing & SEO Copywriting",
    href: "/services/content-strategy",
    ctaText: "Explore Content Strategy",
    desc: "We create people-first landing pages, topic clusters, whitepapers and video scripts that earn rankings and persuade educated buyers. Every piece is tied to a keyword, a funnel stage and a conversion goal.",
    image: "/content-strategy.jpeg",
  },
  {
    num: "05",
    icon: "devices",
    kicker: "Next.js & CRO Architecture",
    title: "Web Design & Development",
    href: "/services/web-development-services",
    ctaText: "Explore Web Development",
    desc: "We build fast, mobile-first websites on modern frameworks such as Next.js and React. Each build is designed around conversion rate optimization (CRO) and clean technical SEO, so the site works as a sales tool and not just a brochure.",
    image: "/website-design.jpeg",
  },
  {
    num: "06",
    icon: "mark_email_read",
    kicker: "Retention & Nurture Flows",
    title: "Email Marketing & Lifecycle Automation",
    href: "/services/email-marketing-services",
    ctaText: "Explore Email Marketing",
    desc: "We set up behavioral email flows, segmentation, deliverability tuning and lead-nurturing sequences that move prospects toward a sale and bring customers back.",
    image: "/email-marketing.jpeg",
  },
];

// ─── Pricing Table Data ─────────────────────────────────────────────────────

const pricingRows = [
  {
    service: "SEO (monthly retainer)",
    range: "$1,500 – $6,000+ / month",
    drivers: "Competitiveness of keywords, site size, content volume, link building scope",
  },
  {
    service: "PPC / Paid Social Management",
    range: "$1,000 – $4,000+ / month (or 10–20% of ad spend) plus ad budget",
    drivers: "Number of platforms, ad spend, creative needs, tracking complexity",
  },
  {
    service: "LinkedIn Outreach & Lead Gen",
    range: "$1,500 – $4,500 / month",
    drivers: "Volume of outreach, data verification, number of ICPs, meeting-booking support",
  },
  {
    service: "Content Marketing",
    range: "$1,000 – $5,000 / month",
    drivers: "Content volume, depth, video or whitepaper production",
  },
  {
    service: "Web Design & Development",
    range: "$5,000 – $30,000+ per project",
    drivers: "Page count, custom features, integrations, e-commerce",
  },
  {
    service: "Email Marketing & Automation",
    range: "$750 – $3,000 / month",
    drivers: "List size, number of flows, segmentation depth",
  },
];

// ─── Agency Evaluation Checklist & Comparison ───────────────────────────────

const chooserChecklist = [
  {
    icon: "person_check",
    title: "Who will actually do the work?",
    desc: "Look for senior specialists, not a sales team that hands you to junior staff.",
  },
  {
    icon: "analytics",
    title: "How do you measure success?",
    desc: "The answer should be leads, cost per lead and revenue, not impressions or follower counts.",
  },
  {
    icon: "workspace_premium",
    title: "Can I see real examples and results?",
    desc: "Ask for case studies in your industry or at your growth stage.",
  },
  {
    icon: "lock_open",
    title: "Do you lock me into long contracts?",
    desc: "Flexible terms are a sign of confidence in the work.",
  },
  {
    icon: "admin_panel_settings",
    title: "Will I own my accounts and data?",
    desc: "You should always own your ad accounts, analytics and website.",
  },
  {
    icon: "hub",
    title: "Is one team handling all channels?",
    desc: "Joined-up SEO, paid, content and web work avoids handoff delays and mixed messaging.",
  },
];

const comparisonRows = [
  {
    factor: "Team",
    gnf: "Senior specialists across SEO, paid, dev and outreach",
    typical: "Mixed seniority, frequent handoffs",
    inHouse: "Limited to hires you can afford",
  },
  {
    factor: "Reporting",
    gnf: "Live dashboard: rankings, leads, CPL, revenue",
    typical: "Monthly PDF, often vanity metrics",
    inHouse: "Depends on tools and skills",
  },
  {
    factor: "Channels",
    gnf: "Integrated under one roof",
    typical: "Often one or two specialties",
    inHouse: "Usually one or two roles",
  },
  {
    factor: "Contracts",
    gnf: "Flexible monthly retainers",
    typical: "Frequent 6–12 month lock-ins",
    inHouse: "Salary plus benefits",
  },
  {
    factor: "Speed to launch",
    gnf: "Fast, with a 90-day roadmap",
    typical: "Slow onboarding",
    inHouse: "Months to hire and train",
  },
];

// ─── Industries Data ────────────────────────────────────────────────────────

const industries = [
  {
    icon: "memory",
    title: "SaaS & Silicon Beach Tech",
    desc: "Product-led SEO, comparison pages, LinkedIn account-based marketing and demo-booking funnels.",
  },
  {
    icon: "shopping_bag",
    title: "E-Commerce & DTC",
    desc: "Meta and Google Shopping campaigns, category-page SEO and retention email for fashion, beauty and lifestyle brands.",
  },
  {
    icon: "health_and_safety",
    title: "Healthcare, Wellness & MedTech",
    desc: "HIPAA-conscious local SEO, patient acquisition funnels and authority content for clinics and health innovators.",
  },
  {
    icon: "apartment",
    title: "Real Estate, Architecture & Construction",
    desc: "Neighborhood landing pages, high-net-worth lead generation and interactive project showcases.",
  },
  {
    icon: "movie",
    title: "Media, Entertainment & Creative Agencies",
    desc: "Brand positioning, thought-leadership content and B2B client acquisition.",
  },
  {
    icon: "account_balance",
    title: "Professional & Financial Services",
    desc: "Trust-building organic visibility and executive outreach for law firms, consultancies and advisors.",
  },
];

// ─── 4-Step Process Data ────────────────────────────────────────────────────

const processPhases = [
  {
    phase: "01",
    stage: "Discovery & Audit",
    timeline: "Week 1–2",
    desc: "Review of site speed, rankings, ad accounts, analytics and LA competitors",
    icon: "manage_search",
  },
  {
    phase: "02",
    stage: "Strategy & Roadmap",
    timeline: "Week 2–3",
    desc: "Channel priorities, keyword map, ICP definition and a 90-day plan tied to revenue KPIs",
    icon: "route",
  },
  {
    phase: "03",
    stage: "Launch",
    timeline: "Week 3–6",
    desc: "Technical fixes, landing pages, content, paid campaigns and outreach sequences go live",
    icon: "rocket_launch",
  },
  {
    phase: "04",
    stage: "Optimize & Report",
    timeline: "Ongoing",
    desc: "Weekly testing, CRO and monthly reporting on leads, CPA and ROI",
    icon: "monitoring",
  },
];

// ─── Verified Case Studies ──────────────────────────────────────────────────

const caseStudies = [
  {
    clientType: "B2B SaaS & Analytics (ThoughtSpot)",
    challenge: "Improve online visibility and reach more qualified enterprise software buyers in competitive search categories.",
    whatWeDid: "Technical & commercial SEO + buyer-intent content strategy + B2B lead generation",
    result: "Stronger search visibility, expanded organic reach, and increased high-intent prospect pipeline.",
    href: "/case-studies/thoughtspot",
  },
  {
    clientType: "E-Commerce & DTC Retail (Nova Retail Co.)",
    challenge: "High reliance on paid acquisition with limited organic share of product & category traffic.",
    whatWeDid: "Category-level SEO + editorial content clusters + automated email retention flows",
    result: "Higher share of organic revenue, stronger category rankings, and a compounding owned audience.",
    href: "/case-studies/nova-retail",
  },
  {
    clientType: "Healthcare & MedTech (HealthStream)",
    challenge: "Reach busy healthcare decision-makers and build qualified B2B pipeline without bloated CPL.",
    whatWeDid: "LinkedIn executive outreach + targeted B2B lead generation + industry authority content",
    result: "Consistent pipeline of qualified healthcare decision-makers and measurable thought leadership.",
    href: "/case-studies/healthstream",
  },
];

// ─── Why LA Companies Choose Grow n Foster ───────────────────────────────────

const whyChooseUs = [
  {
    num: "01",
    title: "Radical Transparency",
    desc: "Live visibility into rankings, qualified leads, cost per lead and attributed revenue. No vanity metrics, no opaque retainers.",
  },
  {
    num: "02",
    title: "Senior, Multi-Disciplinary Team",
    desc: "You work directly with SEO specialists, paid media buyers, developers and B2B copywriters.",
  },
  {
    num: "03",
    title: "Custom Strategy, Never Cookie-Cutter",
    desc: "We tailor the channel mix, messaging and pace to your unit economics and growth stage.",
  },
  {
    num: "04",
    title: "Compounding ROI",
    desc: "Fast-acting paid and outbound channels are paired with SEO and content assets that lower your blended CAC over time.",
  },
  {
    num: "05",
    title: "One Integrated Team",
    desc: "Web, SEO, content, paid and outreach under one roof means no agency handoff friction.",
  },
];

// ─── LA Neighborhoods ───────────────────────────────────────────────────────

const laNeighborhoods = [
  "Downtown LA",
  "Santa Monica",
  "Venice",
  "Culver City",
  "Playa Vista",
  "El Segundo",
  "Hollywood",
  "West Hollywood",
  "Beverly Hills",
  "Burbank",
  "Glendale",
  "Pasadena",
  "Long Beach",
];

// ─── FAQ Data ───────────────────────────────────────────────────────────────

const faqs = [
  {
    q: "How much does digital marketing services cost in Los Angeles?",
    a: "Most Los Angeles businesses spend between $1,500 and $10,000 per month on digital marketing, depending on the channels and competitiveness of their industry. SEO retainers often start around $1,500, paid media management around $1,000 plus ad spend, and web projects from $5,000. Grow 'n' Foster offers flexible monthly retainers and custom packages scoped around your target ROI.",
  },
  {
    q: "How long does it take to see results from digital marketing services?",
    a: "Paid ads and LinkedIn outreach can generate leads within the first 2 to 4 weeks. SEO improvements typically lift impressions in 4 to 6 weeks, with meaningful ranking and lead growth between months 3 and 6. We often combine channels so you have pipeline now while SEO compounds.",
  },
  {
    q: "What makes Grow n Foster different from other digital marketing services providers in Los Angeles?",
    a: "We act as an embedded growth partner rather than a siloed vendor. Web development, SEO, content, paid media and B2B outreach sit under one roof, so there is no handoff friction. You get senior specialists, a live reporting dashboard and a focus on qualified pipeline and revenue.",
  },
  {
    q: "Do you offer digital marketing services near me in Los Angeles?",
    a: "Yes. We serve businesses across Los Angeles County and work with clients remotely, so you get the same service whether you are in Santa Monica, Downtown LA, Burbank or Pasadena. We also build local SEO and Google Business Profile strategies for neighborhood-level visibility.",
  },
  {
    q: "Do you work with local LA businesses and national companies?",
    a: "Both. We run hyper-local SEO and Google Business Profile strategies for businesses serving LA neighborhoods, and national B2B and SaaS growth campaigns for companies headquartered in Southern California.",
  },
  {
    q: "Which digital marketing service should I start with?",
    a: "It depends on your goal. If you need leads quickly, start with paid ads or LinkedIn outreach. If you want lasting, lower-cost growth, start with SEO and content. Your free audit will recommend the best starting point for your budget and stage.",
  },
];

// ─── USA Locations Navigation ──────────────────────────────────────────────

const usaLocations = [
  { label: "Los Angeles, CA", href: "/usa/los-angeles-ca", active: true },
  { label: "Boston, MA", href: "/locations/usa/boston-ma", active: false },
  { label: "Chicago, IL", href: "/usa/chicago-il", active: false },
  { label: "Dallas, TX — SEM", href: "/usa/dallas-tx/search-engine-marketing", active: false },
  { label: "Austin, TX", href: "/locations/usa/austin-tx", active: false },
  { label: "Digital Marketing Services in the USA", href: "/locations/usa", active: false },
];

export default function LosAngelesLocationPageClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactState, contactAction, isContactPending] = useActionState(
    submitContact,
    { success: false, message: "" }
  );

  useEffect(() => {
    const revealCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    };
    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px",
    });
    document
      .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-bottom")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full bg-[#fafaee] text-[#1a1c15] font-hanken antialiased selection:bg-[#BFD189]/40">

      {/* ── BREADCRUMB ── */}
      <div className="w-full bg-[#F7F9F1] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono-code text-[#606853]">
            <Link href="/" className="hover:text-[#283500] transition-colors">Home</Link>
            <span className="material-symbols-outlined text-[13px]">chevron_right</span>
            <Link href="/locations/usa" className="hover:text-[#283500] transition-colors">USA</Link>
            <span className="material-symbols-outlined text-[13px]">chevron_right</span>
            <span className="text-[#606853]">Los Angeles, CA</span>
            <span className="material-symbols-outlined text-[13px]">chevron_right</span>
            <span className="text-[#283500] font-bold">Digital Marketing Services in Los Angeles</span>
          </nav>
          <span className="flex items-center gap-1.5 font-mono-code text-xs text-[#4B5A20]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4B5A20] animate-pulse" />
            Serving Greater Los Angeles County
          </span>
        </div>
      </div>

      {/* ── 1. HERO ── */}
      <section className="relative w-full overflow-hidden bg-[#fafaee] pt-14 pb-20 lg:py-24 border-b border-[#E2E8D5]">
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="la-grid" width="52" height="52" patternUnits="userSpaceOnUse">
                <path d="M 52 0 L 0 0 0 52" fill="none" stroke="#C8D4B0" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#la-grid)" />
          </svg>
        </div>
        <div className="absolute -top-28 -right-20 w-80 h-80 rounded-full bg-[#BFD189]/25 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-16 w-72 h-72 rounded-full bg-[#4B5A20]/8 blur-3xl pointer-events-none" />

        <div className="relative max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-16 items-center">

            {/* LEFT — headline, Direct-Answer Summary & CTAs */}
            <div className="flex flex-col gap-6 reveal-left">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-0.5 bg-[#4B5A20]" />
                <span className="font-mono-code text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
                  LOS ANGELES, CALIFORNIA • DIGITAL MARKETING SERVICES THAT DRIVE REVENUE
                </span>
              </div>

              <h1 className="font-hanken text-[34px] sm:text-[48px] lg:text-[56px] leading-[1.08] font-extrabold tracking-tight text-[#161f00]">
                Digital Marketing Agency Los Angeles Businesses Trust for Pipeline &amp; Growth
              </h1>

              {/* Direct-Answer Summary */}
              <div className="direct-answer p-5 rounded-2xl bg-white border border-[#E2E8D5] shadow-xs">
                <p className="text-sm sm:text-base text-[#283500] font-medium leading-relaxed">
                  Grow &apos;n&apos; Foster is a digital marketing agency in Los Angeles that combines SEO, paid advertising, LinkedIn outreach, content, web development and email marketing under one team. We build measurable lead-generation systems for LA startups, mid-market companies and enterprise brands, with transparent reporting tied to qualified leads and revenue.
                </p>
              </div>

              <p className="text-base text-[#606853] leading-relaxed">
                Los Angeles is one of the most competitive markets in the world, and generic campaigns get lost in it. As a full-service digital marketing agency in Los Angeles, we replace guesswork with data. You get one senior team, one strategy and one dashboard, so every dollar of spend maps to pipeline you can actually see.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
                <a
                  href="#los-angeles-contact"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#283500] text-white font-hanken text-sm sm:text-base font-bold hover:bg-[#4B5A20] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>Get Your Free LA Digital Marketing Audit</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </a>
                <a
                  href="#la-services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[#4B5A20]/40 text-[#283500] font-hanken text-sm sm:text-base font-semibold hover:bg-[#BFD189]/20 hover:border-[#4B5A20] transition-colors whitespace-nowrap"
                >
                  <span>Explore Our Services</span>
                </a>
              </div>

              {/* Trust Bar */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-code font-bold text-[#4B5A20]">
                <span>50+ Happy Clients</span>
                <span className="text-[#BFD189]">•</span>
                <span>200+ Campaigns Launched</span>
                <span className="text-[#BFD189]">•</span>
                <span>550+ Projects Completed</span>
                <span className="text-[#BFD189]">•</span>
                <span>98.4% SLA Deployment Precision</span>
              </div>
            </div>

            {/* RIGHT — Bespoke LA Hero Visual Card */}
            <div className="relative reveal-right">
              <div className="rounded-2xl bg-white border border-[#E2E8D5] shadow-[0_22px_55px_-14px_rgba(40,53,0,0.12)] overflow-hidden">
                <div className="bg-[#283500] px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#BFD189] ring-4 ring-[#BFD189]/30" />
                    <span className="font-mono-code text-xs font-bold text-white/90 uppercase tracking-wider">
                      Los Angeles, CA Growth Hub
                    </span>
                  </div>
                  <span className="font-mono-code text-[10px] font-bold text-[#BFD189] bg-[#BFD189]/10 border border-[#BFD189]/30 px-2.5 py-0.5 rounded">
                    Full-Funnel ROI
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1a1c15]">
                  <img
                    src="/los-angeles-hero.jpg"
                    alt="Los Angeles digital marketing agency organic search growth skyline visual"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* District pills */}
                <div className="px-6 py-4 border-t border-b border-[#E2E8D5] bg-[#F7F9F1] flex flex-wrap gap-1.5">
                  {["Downtown LA", "Santa Monica", "Playa Vista", "Beverly Hills", "Burbank", "Culver City", "Pasadena"].map((d) => (
                    <span key={d} className="px-2.5 py-1 rounded-full bg-white border border-[#E2E8D5] text-[#283500] font-mono-code text-[10px] font-semibold">
                      {d}
                    </span>
                  ))}
                </div>

                <div className="p-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  {[
                    { val: "50+", label: "Clients" },
                    { val: "200+", label: "Campaigns" },
                    { val: "550+", label: "Projects" },
                    { val: "98.4%", label: "SLA Precision" },
                  ].map((s) => (
                    <div key={s.label} className="p-2.5 rounded-xl bg-[#fafaee] border border-[#E2E8D5]">
                      <div className="font-hanken font-extrabold text-lg text-[#283500]">{s.val}</div>
                      <div className="text-[10px] font-mono-code uppercase text-[#606853]">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── 2. AI QUOTABLE DEFINITION + PILLAR LINK ── */}
      <section className="w-full py-12 bg-[#283500] text-white border-b border-[#4B5A20]/40">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-4xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono-code uppercase tracking-widest text-[#BFD189] font-bold">
                <span className="material-symbols-outlined text-sm">menu_book</span>
                <span>Los Angeles Market Overview</span>
              </div>
              <p className="text-sm sm:text-base text-[#e5e9d6] leading-relaxed">
                Digital marketing services in Los Angeles are the strategy, execution and measurement of online channels — SEO, paid ads, outbound lead generation, content, web design and email — used to win customers in the LA market. A good provider ties every channel to qualified leads and revenue, not vanity metrics. Grow &apos;n&apos; Foster delivers these services as one integrated team for LA startups, mid-market and enterprise brands.
              </p>
            </div>
            <Link
              href="/locations/usa"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#BFD189] text-[#283500] font-hanken font-bold text-xs sm:text-sm hover:bg-white transition-colors whitespace-nowrap self-start lg:self-center shadow-md"
            >
              <span>Digital Marketing Services in the USA</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 3. WHY LA BUSINESSES NEED A PRECISION STRATEGY ── */}
      <section className="w-full py-20 lg:py-28 bg-[#f5f6e8] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Market Dynamics
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-6">
              Why Los Angeles Businesses Need a Precision Digital Marketing Strategy
            </h2>
            <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
              Los Angeles is not one market; it is dozens. A wellness brand in Santa Monica, a SaaS company in Playa Vista, an entertainment studio in Burbank and a law firm in Downtown LA all reach different buyers through different channels. The shared problem is cost: competition pushes up ad prices, organic rankings are crowded, and customer acquisition costs climb fast when campaigns are generic.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {[
              {
                icon: "visibility",
                tag: "Organic & Local Reach",
                title: "Visibility",
                desc: "Ranking for high-intent searches across LA County, from “near me” local queries to national commercial keywords.",
              },
              {
                icon: "savings",
                tag: "Controlled CAC",
                title: "Efficiency",
                desc: "Keeping cost per lead and CAC under control as competition and ad costs rise.",
              },
              {
                icon: "verified",
                tag: "Closed-Loop Tracking",
                title: "Accountability",
                desc: "Proving which channel produced which lead, meeting and deal.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-2xl bg-white border border-[#E2E8D5] shadow-xs flex flex-col gap-4 hover:border-[#4B5A20] transition-colors reveal-bottom"
              >
                <div className="w-12 h-12 rounded-xl bg-[#4B5A20]/10 flex items-center justify-center text-[#4B5A20]">
                  <span className="material-symbols-outlined text-2xl">{item.icon}</span>
                </div>
                <span className="inline-block self-start text-[11px] font-mono-code font-bold uppercase tracking-wider text-[#4B5A20] bg-[#4B5A20]/10 px-2.5 py-0.5 rounded">
                  {item.tag}
                </span>
                <h3 className="font-hanken font-bold text-2xl text-[#161f00]">{item.title}</h3>
                <p className="text-sm sm:text-base text-[#606853] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-base font-medium text-[#283500] max-w-3xl">
            That is the gap Grow &apos;n&apos; Foster closes. We start with your numbers, build the plan around them, and report on them every month.
          </p>
        </div>
      </section>

      {/* ── 4. OUR DIGITAL MARKETING SERVICES IN LOS ANGELES, CA ── */}
      <section className="w-full py-20 lg:py-28 bg-[#fafaee] border-b border-[#E2E8D5]" id="la-services">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-16 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Integrated Capabilities
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
              Our Digital Marketing Services in Los Angeles, CA
            </h2>
            <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
              Every service below can run alone or as part of a combined growth plan. Most LA clients start with two or three channels, then expand as results prove out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((svc) => (
              <div
                key={svc.title}
                className="rounded-2xl bg-white border border-[#E2E8D5] overflow-hidden shadow-xs hover:border-[#4B5A20] hover:shadow-md transition-all flex flex-col justify-between reveal-bottom group"
              >
                <div>
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100 border-b border-[#E2E8D5]">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-[#283500]/90 text-white font-mono-code text-xs font-bold px-2.5 py-1 rounded-md backdrop-blur-xs">
                      {svc.num}
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#4B5A20] font-bold">
                      {svc.kicker}
                    </span>
                    <h3 className="font-hanken font-bold text-xl text-[#161f00] leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#606853] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <Link
                    href={svc.href}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#F7F9F1] hover:bg-[#4B5A20] text-[#283500] hover:text-white font-mono-code text-xs font-bold uppercase tracking-wider transition-colors border border-[#E2E8D5]"
                  >
                    <span>{svc.ctaText}</span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. HOW MUCH DO DIGITAL MARKETING SERVICES COST IN LOS ANGELES? ── */}
      <section className="w-full py-20 lg:py-28 bg-[#f5f6e8] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-12 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Transparent Pricing Guide
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
              How Much Do Digital Marketing Services Cost in Los Angeles?
            </h2>
            <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
              Pricing depends on your goals, industry competitiveness and the channels involved. The ranges below are typical for the Los Angeles market and are shown for planning only. Grow &apos;n&apos; Foster scopes every engagement around your target ROI, and you will get a clear, written proposal after your free audit.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white border border-[#E2E8D5] shadow-xs mb-8 reveal">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#283500] text-white font-mono-code text-xs uppercase tracking-wider">
                  <th className="py-4 px-6">Service</th>
                  <th className="py-4 px-6">Typical LA Market Range</th>
                  <th className="py-4 px-6">What Drives the Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8D5] text-sm">
                {pricingRows.map((row) => (
                  <tr key={row.service} className="hover:bg-[#F7F9F1] transition-colors">
                    <td className="py-4 px-6 font-bold text-[#161f00]">{row.service}</td>
                    <td className="py-4 px-6 font-mono-code font-semibold text-[#4B5A20]">{row.range}</td>
                    <td className="py-4 px-6 text-[#606853]">{row.drivers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#BFD189] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 reveal">
            <p className="text-sm sm:text-base text-[#283500] leading-relaxed max-w-3xl">
              <strong>Looking for affordable digital marketing services in Los Angeles?</strong> Affordable should not mean cheap. We keep overhead low and focus spend on the one or two channels most likely to pay back first, then scale up from there.
            </p>
            <a
              href="#los-angeles-contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#283500] text-white font-hanken font-bold text-xs uppercase tracking-wider hover:bg-[#4B5A20] transition-colors whitespace-nowrap"
            >
              <span>Request Custom Scope</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 6. HOW TO CHOOSE A DIGITAL MARKETING SERVICES COMPANY IN LOS ANGELES ── */}
      <section className="w-full py-20 lg:py-28 bg-[#fafaee] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Buyer Checklist &amp; Comparison
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
              How to Choose a Digital Marketing Services Company in Los Angeles
            </h2>
            <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
              With hundreds of agencies in LA, a short checklist helps you compare fairly. Ask every agency you speak with these questions:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {chooserChecklist.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-[#E2E8D5] shadow-xs space-y-3 hover:border-[#4B5A20] transition-colors reveal-bottom"
              >
                <div className="w-10 h-10 rounded-xl bg-[#4B5A20]/10 flex items-center justify-center text-[#4B5A20]">
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                </div>
                <h3 className="font-hanken font-bold text-lg text-[#161f00]">{item.title}</h3>
                <p className="text-sm text-[#606853] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="space-y-4 reveal">
            <h3 className="font-hanken font-bold text-2xl text-[#161f00]">
              Here is how the main options compare:
            </h3>
            <div className="overflow-x-auto rounded-2xl bg-white border border-[#E2E8D5] shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#283500] text-white font-mono-code text-xs uppercase tracking-wider">
                    <th className="py-4 px-6">Factor</th>
                    <th className="py-4 px-6 text-[#BFD189]">Grow n Foster</th>
                    <th className="py-4 px-6">Typical LA Agency</th>
                    <th className="py-4 px-6">In-House Team</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8D5] text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.factor} className="hover:bg-[#F7F9F1] transition-colors">
                      <td className="py-4 px-6 font-bold text-[#161f00]">{row.factor}</td>
                      <td className="py-4 px-6 font-semibold text-[#283500] bg-[#F7F9F1]/70">{row.gnf}</td>
                      <td className="py-4 px-6 text-[#606853]">{row.typical}</td>
                      <td className="py-4 px-6 text-[#606853]">{row.inHouse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. INDUSTRIES WE HELP SCALE ACROSS GREATER LOS ANGELES ── */}
      <section className="w-full py-20 lg:py-28 bg-[#f5f6e8] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Sector Depth
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
              Industries We Help Scale Across Greater Los Angeles
            </h2>
            <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
              Tailored acquisition systems built for Los Angeles&apos;s highest-velocity commercial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="p-7 rounded-2xl bg-white border border-[#E2E8D5] shadow-xs space-y-3 hover:border-[#4B5A20] transition-colors reveal-bottom"
              >
                <div className="w-11 h-11 rounded-xl bg-[#4B5A20]/10 flex items-center justify-center text-[#4B5A20]">
                  <span className="material-symbols-outlined text-2xl">{ind.icon}</span>
                </div>
                <h3 className="font-hanken font-bold text-xl text-[#161f00]">{ind.title}</h3>
                <p className="text-sm text-[#606853] leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. OUR 4-STEP PROCESS FOR LOS ANGELES CLIENTS ── */}
      <section className="w-full py-20 lg:py-28 bg-[#fafaee] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Execution Roadmap
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
              Our 4-Step Process for Los Angeles Clients
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {processPhases.map((p) => (
              <div
                key={p.phase}
                className="p-6 rounded-2xl bg-white border border-[#E2E8D5] shadow-xs flex flex-col justify-between space-y-4 hover:border-[#4B5A20] transition-colors reveal-bottom"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code font-bold text-2xl text-[#4B5A20]">
                      {p.phase}
                    </span>
                    <span className="text-[11px] font-mono-code font-bold text-[#283500] bg-[#BFD189]/40 px-2.5 py-0.5 rounded-full">
                      {p.timeline}
                    </span>
                  </div>
                  <h3 className="font-hanken font-bold text-xl text-[#161f00]">{p.stage}</h3>
                  <p className="text-sm text-[#606853] leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-[#F7F9F1] border border-[#E2E8D5] text-sm sm:text-base text-[#283500] leading-relaxed">
            <strong>How long do results take?</strong> Paid ads and LinkedIn outreach can produce leads in the first few weeks. SEO usually shows early gains in impressions within 4 to 6 weeks, with stronger ranking and lead growth between months 3 and 6.
          </div>
        </div>
      </section>

      {/* ── 9. DIGITAL MARKETING RESULTS & CASE STUDIES ── */}
      <section className="w-full py-20 lg:py-28 bg-[#f5f6e8] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal">
            <div className="max-w-3xl">
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
                Proven Track Record
              </span>
              <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
                Digital Marketing Results &amp; Case Studies
              </h2>
              <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
                Our work is measured in outcomes. Across the business we have supported 50+ clients, launched 200+ campaigns and completed 550+ projects, with a 98.4% SLA deployment precision rate.
              </p>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#283500] text-white font-hanken font-bold text-xs uppercase tracking-wider hover:bg-[#4B5A20] transition-colors whitespace-nowrap self-start"
            >
              <span>View All Case Studies</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl bg-white border border-[#E2E8D5] shadow-xs reveal">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#283500] text-white font-mono-code text-xs uppercase tracking-wider">
                  <th className="py-4 px-6">Client Focus</th>
                  <th className="py-4 px-6">Challenge</th>
                  <th className="py-4 px-6">What We Did</th>
                  <th className="py-4 px-6">Verified Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8D5] text-sm">
                {caseStudies.map((cs) => (
                  <tr key={cs.clientType} className="hover:bg-[#F7F9F1] transition-colors">
                    <td className="py-5 px-6 font-bold text-[#161f00]">
                      <Link href={cs.href} className="hover:text-[#4B5A20] underline decoration-[#BFD189] underline-offset-4">
                        {cs.clientType}
                      </Link>
                    </td>
                    <td className="py-5 px-6 text-[#606853]">{cs.challenge}</td>
                    <td className="py-5 px-6 font-medium text-[#283500]">{cs.whatWeDid}</td>
                    <td className="py-5 px-6 text-[#283500] font-semibold">{cs.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 10. WHY LOS ANGELES COMPANIES CHOOSE GROW N FOSTER ── */}
      <section className="w-full py-20 lg:py-28 bg-[#fafaee] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-14 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Agency Standards
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3">
              Why Los Angeles Companies Choose Grow n Foster
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item) => (
              <div
                key={item.num}
                className="p-7 rounded-2xl bg-white border border-[#E2E8D5] shadow-xs space-y-3 hover:border-[#4B5A20] transition-colors reveal-bottom"
              >
                <span className="inline-block text-xs font-mono-code font-bold text-[#4B5A20] bg-[#4B5A20]/10 px-2.5 py-0.5 rounded">
                  {item.num}
                </span>
                <h3 className="font-hanken font-bold text-xl text-[#161f00]">{item.title}</h3>
                <p className="text-sm text-[#606853] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 11. AREAS WE SERVE ACROSS LOS ANGELES COUNTY (WITH MAP IMAGE) ── */}
      <section className="w-full py-20 lg:py-28 bg-[#f5f6e8] border-b border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 reveal-left">
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
                Greater LA Service Coverage
              </span>
              <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight">
                Areas We Serve Across Los Angeles County
              </h2>
              <p className="text-base sm:text-lg text-[#606853] leading-relaxed">
                We work with businesses across Los Angeles and nearby communities, including Downtown LA, Santa Monica, Venice, Culver City, Playa Vista, El Segundo, Hollywood, West Hollywood, Beverly Hills, Burbank, Glendale, Pasadena and Long Beach. Our team works remotely, so you get full-service support wherever your office is, with local market knowledge built into every campaign.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {laNeighborhoods.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-[#E2E8D5] text-xs font-mono-code font-semibold text-[#283500] shadow-2xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4B5A20]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="reveal-right">
              <div className="rounded-3xl bg-white border border-[#E2E8D5] overflow-hidden shadow-lg">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/los-angeles-map.jpg"
                    alt="Map of Greater Los Angeles areas served by Grow n Foster"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 bg-[#283500] text-white flex items-center justify-between gap-4">
                  <div className="text-xs font-mono-code text-[#BFD189]">
                    Local SEO &amp; Geo-Targeted PPC Across 13+ LA Submarkets
                  </div>
                  <a
                    href="#los-angeles-contact"
                    className="text-xs font-mono-code font-bold text-white hover:text-[#BFD189] underline whitespace-nowrap"
                  >
                    Target Your Area &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. FREQUENTLY ASKED QUESTIONS ── */}
      <section className="w-full py-20 lg:py-28 bg-[#fafaee] border-b border-[#E2E8D5]" id="faq">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal">
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#4B5A20]">
              Got Questions?
            </span>
            <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#161f00] tracking-tight mt-3 mb-4">
              Frequently Asked Questions About Digital Marketing Services in Los Angeles
            </h2>
          </div>

          <div className="space-y-3.5 reveal">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#E2E8D5] overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-hanken font-bold text-base sm:text-lg text-[#161f00] hover:text-[#4B5A20] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`material-symbols-outlined text-xl text-[#4B5A20] transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm text-[#606853] leading-relaxed border-t border-[#E2E8D5]/60 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 13. BOTTOM CONVERSION BANNER & FREE AUDIT FORM ── */}
      <section className="w-full py-20 lg:py-28 bg-[#283500] text-white relative overflow-hidden" id="los-angeles-contact">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="la-cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#la-cta-grid)" />
          </svg>
        </div>

        <div className="relative max-w-[1320px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 reveal-left">
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-[#BFD189]">
                48-Hour Growth Roadmap
              </span>
              <h2 className="font-hanken text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Get a Free Digital Marketing Audit for Your Los Angeles Business
              </h2>
              <p className="text-base sm:text-lg text-[#C8CFB4] leading-relaxed">
                See your growth roadmap in 48 hours. We will review your website, search visibility, ads and competitors, then show you where the fastest wins are. No pressure, no obligation. Book a free strategy session with the Grow &apos;n&apos; Foster team or email us at{" "}
                <a href="mailto:info@grownfoster.com" className="text-[#BFD189] underline">
                  info@grownfoster.com
                </a>
                .
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "Full SEO & Core Web Vitals opportunity breakdown",
                  "Paid ads, ROAS & landing page conversion leak check",
                  "Tailored 90-day Los Angeles growth priorities",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#C8CFB4]">
                    <span className="material-symbols-outlined text-[#BFD189] text-lg">check_circle</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-right">
              <div className="bg-white rounded-3xl p-8 sm:p-10 text-[#1a1c15] shadow-2xl border border-white/20">
                <div className="mb-6 space-y-1">
                  <h3 className="font-hanken font-bold text-2xl text-[#161f00]">
                    Get My Free LA Growth Audit
                  </h3>
                  <p className="text-xs text-[#606853]">
                    Tell us about your business and receive your custom 48-hour growth audit.
                  </p>
                </div>

                {contactState?.success ? (
                  <div className="p-6 rounded-2xl bg-[#F7F9F1] border border-[#BFD189] text-center space-y-2">
                    <span className="material-symbols-outlined text-4xl text-[#4B5A20]">check_circle</span>
                    <h4 className="font-hanken font-bold text-lg text-[#161f00]">Audit Request Received!</h4>
                    <p className="text-xs text-[#606853]">
                      {contactState.message || "Thank you. Our team will prepare your Los Angeles growth roadmap within 48 hours."}
                    </p>
                  </div>
                ) : (
                  <form action={contactAction} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono-code text-[#4B5A20] uppercase font-bold mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        placeholder="Alex Morgan"
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8D5] text-sm text-[#1a1c15] bg-[#F7F9F1] focus:outline-none focus:border-[#4B5A20] focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono-code text-[#4B5A20] uppercase font-bold mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="alex@company.com"
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8D5] text-sm text-[#1a1c15] bg-[#F7F9F1] focus:outline-none focus:border-[#4B5A20] focus:bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono-code text-[#4B5A20] uppercase font-bold mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+1 (310) 000-0000"
                          className="w-full px-4 py-3 rounded-xl border border-[#E2E8D5] text-sm text-[#1a1c15] bg-[#F7F9F1] focus:outline-none focus:border-[#4B5A20] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code text-[#4B5A20] uppercase font-bold mb-1.5">
                        Website URL
                      </label>
                      <input
                        type="url"
                        name="website"
                        placeholder="https://yourcompany.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8D5] text-sm text-[#1a1c15] bg-[#F7F9F1] focus:outline-none focus:border-[#4B5A20] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code text-[#4B5A20] uppercase font-bold mb-1.5">
                        Primary Service *
                      </label>
                      <select
                        name="service"
                        required
                        defaultValue="SEO Services in Los Angeles"
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8D5] text-sm text-[#1a1c15] bg-[#F7F9F1] focus:outline-none focus:border-[#4B5A20] focus:bg-white transition-colors"
                      >
                        <option value="SEO Services in Los Angeles">SEO Services in Los Angeles</option>
                        <option value="PPC & Paid Social Management">PPC &amp; Paid Social Management</option>
                        <option value="LinkedIn Outreach & B2B Lead Generation">LinkedIn Outreach &amp; B2B Lead Gen</option>
                        <option value="Content Marketing & SEO Copywriting">Content Marketing &amp; Copywriting</option>
                        <option value="Web Design & Development">Web Design &amp; Development</option>
                        <option value="Email Marketing & Lifecycle Automation">Email Marketing &amp; Automation</option>
                        <option value="Full-Service LA Growth Package">Full-Service LA Growth Package</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-code text-[#4B5A20] uppercase font-bold mb-1.5">
                        Project &amp; Growth Goals *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={3}
                        placeholder="Tell us about your LA business, target audience and what results you want to achieve..."
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8D5] text-sm text-[#1a1c15] bg-[#F7F9F1] focus:outline-none focus:border-[#4B5A20] focus:bg-white transition-colors"
                      />
                    </div>

                    {contactState?.message && !contactState.success && (
                      <p className="text-xs text-red-600 font-mono-code">{contactState.message}</p>
                    )}

                    <button
                      type="submit"
                      disabled={isContactPending}
                      className="w-full py-4 px-6 rounded-xl bg-[#283500] hover:bg-[#4B5A20] disabled:bg-[#283500]/50 text-white font-hanken font-bold text-base transition-all duration-200 shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{isContactPending ? "Submitting..." : "Get My Free LA Growth Audit"}</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 14. USA MARKETS CROSS-NAVIGATION ── */}
      <section className="w-full py-12 bg-[#F7F9F1] border-t border-[#E2E8D5]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#4B5A20] font-bold">
              Explore USA Markets
            </span>
            <div className="text-sm font-hanken text-[#606853]">
              Explore our national pillar and regional growth hubs across the United States.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {usaLocations.map((loc) => (
              <Link
                key={loc.label}
                href={loc.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-code transition-all ${
                  loc.active
                    ? "bg-[#283500] text-white font-bold"
                    : "bg-white border border-[#E2E8D5] text-[#283500] hover:bg-[#4B5A20] hover:text-white"
                }`}
              >
                {loc.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
