import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Globe,
  Cpu,
  X,
  ExternalLink,
  Mail,
  Github,
  Linkedin,
  FileText,
  FolderOpen,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Play,
  ChevronRight,
  Printer,
  Monitor,
  Calendar,
  Video,
  Mic,
  Megaphone,
  Bot,
  Image as ImageIcon
} from 'lucide-react';

// ==========================================
// DATA SECTION (EDIT YOUR LINKS & IMAGES HERE)
// ==========================================
const PROFILE = {
  name: 'Muhammad Gilar Helas Duta',
  role: 'AI Enthusiast & Digital Multimedia Specialist',
  location: 'Surakarta, Indonesia — Open to Relocation (Malaysia) & Remote',
  email: 'mailto:YOUR_EMAIL@gmail.com',
  whatsapp: 'https://wa.me/628XXXXXXXXXX',
  linkedin: 'https://linkedin.com/in/YOUR_LINKEDIN_HANDLE',
  github: 'https://github.com/teamcreativeagratama-web',
  cvDrive: 'https://drive.google.com/YOUR_CV_LINK',
  portfolioDrive: 'https://drive.google.com/YOUR_PORTFOLIO_FOLDER_LINK',
  liveWeb: 'https://www.centralsaktimotor.com',
  igCentral: 'https://instagram.com/centralsaktiofficial',
  igMegaban: 'https://instagram.com/megaban.id',
};

const METRICS = [
  { value: '30+', label: 'Campuses Spoken At', sub: 'Student Legislative Speaker' },
  { value: '64+', label: 'Motorcycle Models', sub: 'Live Web Catalog & Pricelist' },
  { value: '10+', label: 'Branches Tracked', sub: 'Automated KPI & Review Dashboards' },
  { value: '9:16', label: 'Motion & AI Reels', sub: 'Procedural Canvas & Audio Workflows' },
];

// 8 Clean Master Pillars in Flash View ("All")
const SHOWCASE = [
  {
    id: 'digital-branding',
    title: 'Digital Branding & Graphic Design',
    category: 'Digital Branding',
    subtitle: 'Promo, E-Catalog, E-Brochure, Digital Signage, Leaflets & Social Media',
    icon: Monitor,
    accent: 'from-sky-500/20 to-blue-500/10',
    role: 'Digital Brand & Graphic Designer',
    tools: ['Graphic Design', 'Photoshop', 'Canva', 'Figma', 'CorelDraw', 'AI Asset Prompts'],
    subCategories: [
      {
        name: 'Promo & Campaign Key Visuals',
        desc: 'Monthly H1/H2/H3 promotional posters, 12.12/KADO campaigns, recruitment posters, and thematic campaign artwork (3:4 & 1:1).',
        image: '',
        link: 'https://instagram.com/centralsaktiofficial',
      },
      {
        name: 'E-Catalog & E-Brochure',
        desc: 'Interactive product catalogs (Scoopy, Genio, 64-model pricelists) and digital brochures tailored for WhatsApp & sales teams.',
        image: '',
        link: 'https://www.centralsaktimotor.com',
      },
      {
        name: 'Digital Signage & Event Leaflets',
        desc: 'In-store dealership digital signage displays, event leaflets, and live streaming overlay templates (TikTok & Shopee Live).',
        image: '',
        link: '',
      },
      {
        name: 'Social Media Needs',
        desc: 'Consistent feeds, carousels, story templates, and Shopee storefront banners across @centralsaktiofficial, @centralsakti.agratama, and @megaban.id.',
        image: '',
        link: 'https://instagram.com/megaban.id',
      },
    ],
  },
  {
    id: 'physical-branding',
    title: 'Physical Branding & Merchandise',
    category: 'Physical Branding',
    subtitle: 'Apparel, MMT, Umbul-Umbul, Calendars, Cards, Displays & Merch',
    icon: Printer,
    accent: 'from-amber-500/20 to-orange-500/10',
    role: 'Graphic, Print & Production Designer',
    tools: ['Graphic Design', 'CorelDraw', 'DTF / Plastisol', 'UV DTF', 'Epson L14150 A3', 'Vendor QC'],
    subCategories: [
      {
        name: 'Branding & Merch (Tissue, Kaos, Gelas, Vest)',
        desc: 'Co-branded tissue boxes, Cotton Combed 24s/30s T-shirts, vests/rompi, mugs/glasses, tumblers, pouches, hand fans (kipas), pins, and keychains.',
        image: '',
        link: '',
      },
      {
        name: 'MMT & Outdoor Signage',
        desc: 'Large-format MMT banners (spanduk), T-banners, X-banners, stage backdrops, and 100 pcs of 4.8m × 0.9m umbul-umbul supported by FIF.',
        image: '',
        link: '',
      },
      {
        name: 'Corporate Print & Cards',
        desc: '2027 corporate calendars (3 variants, 800 pcs), promotional vouchers, and AHASS Membership cards.',
        image: '',
        link: '',
      },
      {
        name: 'POS Displays, Wobblers & Stickers',
        desc: 'Wobblers, service reminder stickers, brochures, and acrylic desk displays deployed across 10 branches and service posts.',
        image: '',
        link: '',
      },
    ],
  },
  {
    id: 'promotion',
    title: 'Promotion Campaigns',
    category: 'Promotion',
    subtitle: 'Offline Activation & Online Conversion Programs',
    icon: Megaphone,
    accent: 'from-pink-500/20 to-rose-500/10',
    role: 'Promotion Strategist & Campaign Lead',
    tools: ['Juklak Promo', 'Activation Gimmicks', 'TikTok Live', 'Google Review Growth', 'Membership'],
    subCategories: [
      {
        name: 'Offline Promotions',
        desc: 'Multi-million rupiah lucky draws (undian berhadiah), discount vouchers, spin wheel activations, mystery pull prizes (hadiah cabutan), vending claw machines, and seasonal thematic promos (Free Goat for Eid al-Adha, Angpao for Lunar New Year, Fitrah Promo for Eid al-Fitr).',
        image: '',
        link: '',
      },
      {
        name: 'Online Promotions',
        desc: 'Special TikTok Live streaming promos, AHASS Membership loyalty perks, and special rewards for customers submitting Google Reviews.',
        image: '',
        link: 'https://instagram.com/centralsaktiofficial',
      },
    ],
  },
  {
    id: 'ai-automation',
    title: 'AI Workflows & Automation',
    category: 'AI',
    subtitle: 'CS Chatbot AI (Cekat.AI), Generative Assets & Motion Automation',
    icon: Bot,
    accent: 'from-cyan-500/20 to-sky-500/10',
    role: 'AI Enthusiast & Workflow Architect',
    tools: ['Cekat.AI (WhatsApp API)', 'Claude', 'ChatGPT', 'Gemini', 'Veo', 'HeyGen', 'HTML5 Canvas'],
    subCategories: [
      {
        name: 'CS Chatbot AI (Cekat.AI)',
        desc: 'Automated WhatsApp Business API customer service agent (CINTA) via Cekat.AI handling inquiries, promo info, and branch routing 24/7.',
        image: '',
        link: '',
      },
      {
        name: 'Generative AI Image & Prompts',
        desc: 'Structured agency-grade prompt engineering with strict 10%–20% safe-zone rules and layered background-to-text workflows.',
        image: '',
        link: '',
      },
      {
        name: 'AI Video & Procedural Motion',
        desc: 'Automated 9:16 vertical videos combining HTML5 Canvas, synthesized SFX, voiceovers, Veo, HeyGen, Pippit, and CapCut.',
        image: '',
        link: '',
      },
    ],
  },
  {
    id: 'event-organizer',
    title: 'Event Organizer',
    category: 'Event Organizer',
    subtitle: 'International, National & Regional Event Leadership',
    icon: Calendar,
    accent: 'from-rose-500/20 to-red-500/10',
    role: 'LO, PIC & Event Promoter',
    tools: ['Stakeholder Management', 'Run-of-Show', 'Logistics', 'Event Branding'],
    subCategories: [
      {
        name: 'International',
        desc: 'TEDx UNS — Liaison Officer (LO). Managed end-to-end speaker coordination, schedules, hospitality, and stage readiness.',
        image: '',
        link: '',
      },
      {
        name: 'National',
        desc: 'Pelindo 3 Goes to Campus — Person in Charge (PIC). Led event execution, venue flow, cross-team coordination, and corporate stakeholder alignment.',
        image: '',
        link: '',
      },
      {
        name: 'Regional',
        desc: 'Honda Vario 125 Street Rolling City with Paguyuban Honda Soloraya, plus branch-wide promotional setups and SOP socializations across Solo Raya.',
        image: '',
        link: '',
      },
    ],
  },
  {
    id: 'video-production',
    title: 'Video Production, Shooting & Photography',
    category: 'Video & Photo',
    subtitle: 'Take Shooting, Editing, Basic Photography, Company Profile & Reels',
    icon: Video,
    accent: 'from-violet-500/20 to-purple-500/10',
    role: 'Videographer, Video Editor & Basic Photographer',
    tools: ['Take Shooting', 'Video Editing', 'Basic Photography', 'CapCut', 'HTML5 Canvas', 'Veo', 'HeyGen'],
    subCategories: [
      {
        name: 'Take Shooting, Editing & Basic Photography',
        desc: 'On-site video shooting (framing, camera movement, audio capture), post-production editing, and basic product/event photography for dealership units, workshops, and brand campaigns.',
        image: '',
        link: '',
      },
      {
        name: 'Company Profile',
        desc: 'Structured brand storytelling videos highlighting dealership networks, workshops, and corporate milestones.',
        image: '',
        link: '',
      },
      {
        name: 'B-Roll Product Showcase',
        desc: 'Crisp automotive unit, tire, and service showcase reels highlighting key features and visual angles.',
        image: '',
        link: '',
      },
      {
        name: 'Motion Graphic',
        desc: 'Automated 1080×1920 vertical motion graphics built with HTML5 Canvas, synthesized SFX, and strict TikTok/Reels safe zones.',
        image: '',
        link: '',
      },
      {
        name: 'Short Viral Content',
        desc: 'Fast-paced 9:16 Reels/TikTok hooks and trend-driven automotive content engineered for reach and engagement.',
        image: '',
        link: 'https://instagram.com/megaban.id',
      },
      {
        name: 'Education Content',
        desc: 'Informative short-form explainers on motorcycle maintenance, tire/spooring care, and faceless YouTube Shorts channels.',
        image: '',
        link: '',
      },
    ],
  },
  {
    id: 'web-data',
    title: 'Web & Data Systems',
    category: 'Web & Data',
    subtitle: 'Website, Apps Script, Looker Studio, Promo & Review Automation',
    icon: Globe,
    accent: 'from-emerald-500/20 to-teal-500/10',
    role: 'Full-Stack Web & Analytics Developer',
    tools: ['React', 'Tailwind CSS', 'Supabase', 'Cloudflare', 'Google Apps Script', 'Looker Studio', 'Apify'],
    subCategories: [
      {
        name: 'Website',
        desc: 'Live corporate catalog www.centralsaktimotor.com built with React, Tailwind CSS, Supabase, and Cloudflare.',
        image: '',
        link: 'https://www.centralsaktimotor.com',
      },
      {
        name: 'Google Apps Script',
        desc: 'Custom live web dashboards tracking AHASS Membership activation, benefit claims, and branch operational metrics.',
        image: '',
        link: '',
      },
      {
        name: 'Looker Studio',
        desc: 'Executive reporting suites visualizing multi-branch promotional metrics, KPIs, and period comparisons.',
        image: '',
        link: '',
      },
      {
        name: 'Promo Monitoring',
        desc: 'Real-time tracking dashboard for H1/H2/H3 promotional realizations, redemptions, and branch target pacing.',
        image: '',
        link: '',
      },
      {
        name: 'Automated Google Review Monitoring',
        desc: 'Automated Google Maps review scraping & pacing tracker across 10 branches using Apify and live dashboards.',
        image: '',
        link: '',
      },
      {
        name: 'Credit Simulator',
        desc: 'Interactive motorcycle credit simulation module embedded directly into the web catalog covering 64 variants.',
        image: '',
        link: 'https://www.centralsaktimotor.com',
      },
      {
        name: 'Automation Daily Report',
        desc: 'Automated daily/weekly branch reporting workflows replacing manual spreadsheet recaps.',
        image: '',
        link: '',
      },
      {
        name: 's.id & Linktr.ee',
        desc: 'Centralized link-in-bio microsites organizing dealership branches, promos, live streaming, and customer service links.',
        image: '',
        link: '',
      },
    ],
  },
  {
    id: 'public-speaking',
    title: 'Public Speaking',
    category: 'Public Speaking',
    subtitle: '30+ Campuses in Central Java & Corporate Socializations',
    icon: Mic,
    accent: 'from-purple-500/20 to-fuchsia-500/10',
    role: 'Keynote Speaker & Facilitator',
    tools: ['Public Speaking', 'Policy Frameworks', 'SOP Training', 'Audience Engagement'],
    subCategories: [
      {
        name: '30+ Campuses (Student Legislative Speaker)',
        desc: 'Delivered legislative, leadership, and organizational strategy talks across more than 30 university campuses in Central Java.',
        image: '',
        link: '',
      },
      {
        name: 'Branch-Wide SOP Socializations',
        desc: 'Led online standardization sessions covering AHASS Membership, Google Review targets, and live streaming SOPs for branch teams.',
        image: '',
        link: '',
      },
    ],
  },
];

const CATEGORIES = ['All', ...SHOWCASE.map((s) => s.category)];

const STACK = [
  {
    icon: Monitor,
    title: 'Digital & Physical Branding',
    items: ['Promo, E-Catalog, E-Brochure & Signage', 'MMT, X/T-Banner, Backdrop & Umbul-Umbul', 'Calendars, Vouchers, Cards & Displays', 'Shirts, Vests, Tumblers, Pouches, Pins & Mugs'],
  },
  {
    icon: Megaphone,
    title: 'Promotion & Events',
    items: ['Offline Activations & Thematic Promos', 'TikTok Live, Membership & Review Promos', 'Event Ops (International/National/Regional)', 'Public Speaking (30+ Campuses)'],
  },
  {
    icon: Cpu,
    title: 'AI, Video & Photography',
    items: ['Take Shooting, Editing & Basic Photography', 'Company Profile, B-Roll & Viral Reels', 'CS Chatbot AI (Cekat.AI WhatsApp API)', 'HTML5 Canvas, Veo, HeyGen & CapCut'],
  },
  {
    icon: Globe,
    title: 'Web & Data Systems',
    items: ['React, Tailwind, Supabase & Cloudflare', 'Google Apps Script & Looker Studio', 'Promo & Google Review Automation', 'Credit Simulator, s.id & Linktr.ee'],
  },
];

function MotionCanvasPreview() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let frameId;
    let t = 0;

    const draw = () => {
      t += 0.025;
      const w = canvas.width;
      const h = canvas.height;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0a0a0f');
      grad.addColorStop(0.5, '#111827');
      grad.addColorStop(1, '#09090b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      const step = 28;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = (t * 20) % step; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const orbX = w * 0.5 + Math.sin(t) * 35;
      const orbY = h * 0.45 + Math.cos(t * 0.8) * 40;
      const radial = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, 110);
      radial.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
      radial.addColorStop(0.5, 'rgba(99, 102, 241, 0.12)');
      radial.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(16, h * 0.14);
      ctx.lineTo(w - 16, h * 0.14);
      ctx.moveTo(16, h * 0.84);
      ctx.lineTo(w - 16, h * 0.84);
      ctx.stroke();
      ctx.setLineDash([]);

      const bars = 12;
      const startX = w * 0.5 - (bars * 12) / 2;
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < bars; i++) {
        const barH = 10 + Math.abs(Math.sin(t * 2.5 + i * 0.55)) * 34;
        ctx.fillRect(startX + i * 12, h * 0.58 - barH / 2, 5, barH);
      }

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TOP SAFE ZONE (14%)', w / 2, h * 0.11);
      ctx.fillText('BOTTOM SAFE ZONE (16%)', w / 2, h * 0.89);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('9:16 MOTION LAB', w / 2, h * 0.42);
      ctx.fillStyle = 'rgba(56,189,248,0.9)';
      ctx.font = '11px monospace';
      ctx.fillText('PROCEDURAL CANVAS + AI SYNC', w / 2, h * 0.47);

      frameId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={270}
      height={480}
      className="w-full max-w-[260px] rounded-2xl border border-white/10 shadow-2xl shadow-sky-900/20"
    />
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPillar, setSelectedPillar] = useState(null);
  const [activeSubIndex, setActiveSubIndex] = useState(0);

  const filtered =
    activeCategory === 'All'
      ? SHOWCASE
      : SHOWCASE.filter((s) => s.category === activeCategory);

  const openModal = (pillar) => {
    setSelectedPillar(pillar);
    setActiveSubIndex(0);
  };

  const activeSub = selectedPillar ? selectedPillar.subCategories[activeSubIndex] : null;

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-sky-500/30">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-neutral-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold tracking-tight text-sm md:text-base">
              Gilar Helas Duta
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-400">
            <a href="#work" className="hover:text-white transition">Flash View</a>
            <a href="#motion" className="hover:text-white transition">Motion Lab</a>
            <a href="#stack" className="hover:text-white transition">Core Stack</a>
            <a href="#links" className="hover:text-white transition">Channels</a>
          </nav>
          <a
            href="#links"
            className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-neutral-950 hover:bg-neutral-200 transition"
          >
            Connect
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 md:pt-24 md:pb-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-300 mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          Open to Relocation (Malaysia) &amp; Remote Roles
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl leading-[1.08]">
          Digital &amp; Physical Branding,{' '}
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            AI Automation,
          </span>{' '}
          Promotions, Events &amp; Speaking.
        </h1>

        <p className="mt-6 max-w-2xl text-base md:text-lg text-neutral-400 leading-relaxed">
          I’m <strong className="text-white">{PROFILE.name}</strong>. I combine graphic design, digital &amp; physical branding, offline/online promotion activations, AI chatbot &amp; video automation, full-stack web &amp; data dashboards, event leadership (TEDx UNS, Pelindo 3), and public speaking across 30+ campuses in Central Java.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-neutral-200 transition"
          >
            Explore Flash View <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.cvDrive}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
          >
            <FileText className="h-4 w-4" /> View Full CV (PDF)
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-neutral-900/50 p-5">
              <div className="text-2xl md:text-3xl font-bold text-white">{m.value}</div>
              <div className="mt-1 text-sm font-medium text-sky-300">{m.label}</div>
              <div className="mt-0.5 text-xs text-neutral-500">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Flash View Showcase (8 Clean Pillars) */}
      <section id="work" className="mx-auto max-w-6xl px-5 py-14 border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Flash View Showcase</h2>
            <p className="mt-1 text-sm text-neutral-400">
              Click any pillar card to explore its sub-categories, image previews, and links.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  activeCategory === cat
                    ? 'bg-sky-500 text-neutral-950 font-semibold'
                    : 'border border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.id}
                onClick={() => openModal(pillar)}
                className={`group text-left rounded-2xl border border-white/10 bg-gradient-to-br ${pillar.accent} p-5 hover:border-sky-400/50 transition flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-neutral-200">
                      <Icon className="h-3.5 w-3.5" /> {pillar.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-white transition" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs text-neutral-300 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1">
                  {pillar.subCategories.slice(0, 2).map((sub, idx) => (
                    <span
                      key={idx}
                      className="rounded border border-white/10 bg-neutral-950/50 px-2 py-0.5 text-[10px] text-neutral-300"
                    >
                      {sub.name.split(' (')[0]}
                    </span>
                  ))}
                  {pillar.subCategories.length > 2 && (
                    <span className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] text-sky-300">
                      +{pillar.subCategories.length - 2} more
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Motion Lab Section */}
      <section id="motion" className="mx-auto max-w-6xl px-5 py-14 border-t border-white/5">
        <div className="grid gap-10 md:grid-cols-2 items-center rounded-3xl border border-white/10 bg-neutral-900/40 p-7 md:p-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
              <Play className="h-3.5 w-3.5" /> Video Reel &amp; AI Motion Lab
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
              Automated 9:16 Vertical Video Systems
            </h2>
            <p className="mt-4 text-sm md:text-base text-neutral-300 leading-relaxed">
              Every frame is designed around strict TikTok &amp; Reels UI safe zones (10%–20% top/bottom margin) so headlines never get blocked by captions or icons. I combine <strong className="text-white">HTML5 Canvas, Claude, Veo, HeyGen, and CapCut</strong> to rapidly turn scripts into crisp vertical videos.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-neutral-300">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Layered background artwork separated from crisp typography
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Voiceover-synced motion pacing &amp; synthesized audio cues
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                Built for multi-branch campaigns &amp; faceless YouTube Shorts networks
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <MotionCanvasPreview />
          </div>
        </div>
      </section>

      {/* Core Stack Bento Grid */}
      <section id="stack" className="mx-auto max-w-6xl px-5 py-14 border-t border-white/5">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-8">Core Capabilities</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div key={idx} className="rounded-2xl border border-white/10 bg-neutral-900/50 p-5">
                <div className="mb-4 inline-flex rounded-xl bg-white/5 p-2.5 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white mb-3">{group.title}</h3>
                <ul className="space-y-2 text-xs text-neutral-400">
                  {group.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <ChevronRight className="h-3.5 w-3.5 text-sky-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore More & Connect Hub */}
      <section id="links" className="mx-auto max-w-6xl px-5 py-16 border-t border-white/5">
        <div className="max-w-2xl mb-8">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Explore Full Portfolio &amp; Connect</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Access complete design folders, video reels, live websites, and direct contact channels below.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: 'Live Website — Central Sakti', sub: 'centralsaktimotor.com', href: PROFILE.liveWeb, icon: Globe },
            { label: 'Full Portfolio Drive Folder', sub: 'Print, Physical Merch & Reels', href: PROFILE.portfolioDrive, icon: FolderOpen },
            { label: 'Download CV (PDF)', sub: 'ATS-Friendly English Resume', href: PROFILE.cvDrive, icon: FileText },
            { label: 'LinkedIn Profile', sub: 'Experience & Endorsements', href: PROFILE.linkedin, icon: Linkedin },
            { label: 'GitHub Repositories', sub: 'Web Apps & Scripts', href: PROFILE.github, icon: Github },
            { label: 'WhatsApp Direct', sub: 'Fast Response for Interviews', href: PROFILE.whatsapp, icon: MessageCircle },
            { label: 'Instagram — @centralsaktiofficial', sub: 'Managed Brand Account', href: PROFILE.igCentral, icon: ExternalLink },
            { label: 'Instagram — @megaban.id', sub: 'Managed Automotive Client', href: PROFILE.igMegaban, icon: ExternalLink },
            { label: 'Email Me', sub: 'Direct Collaboration Inquiry', href: PROFILE.email, icon: Mail },
          ].map((link, i) => {
            const Icon = link.icon;
            return (
              <a
                key={i}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-neutral-900/50 p-4 hover:border-sky-400/50 hover:bg-neutral-900 transition"
              >
                <div className="flex items-center gap-3.5">
                  <div className="rounded-xl bg-white/5 p-2.5 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{link.label}</div>
                    <div className="text-xs text-neutral-400">{link.sub}</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-neutral-500" />
              </a>
            );
          })}
        </div>

        <footer className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
          <span>© 2026 {PROFILE.name}. Built with React, Tailwind CSS &amp; Cloudflare.</span>
          <span>{PROFILE.location}</span>
        </footer>
      </section>

      {/* Modal with Sub-Category Tabs & Image Preview Slot */}
      {selectedPillar && activeSub && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-white/15 bg-neutral-900 p-6 md:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
                  {selectedPillar.category}
                </span>
                <h3 className="mt-3 text-xl md:text-2xl font-bold text-white">
                  {selectedPillar.title}
                </h3>
                <p className="text-xs text-neutral-400 mt-1">{selectedPillar.role}</p>
              </div>
              <button
                onClick={() => setSelectedPillar(null)}
                className="rounded-full bg-white/10 p-2 text-neutral-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sub-Category Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedPillar.subCategories.map((sub, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSubIndex(idx)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    activeSubIndex === idx
                      ? 'bg-white text-neutral-950 font-semibold'
                      : 'border border-white/10 bg-neutral-950/60 text-neutral-300 hover:bg-white/10'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>

            {/* Image Preview Slot */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-neutral-950">
              {activeSub.image ? (
                <img
                  src={activeSub.image}
                  alt={activeSub.name}
                  className="w-full max-h-72 object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-12 px-4 text-center text-neutral-500">
                  <ImageIcon className="h-8 w-8 mb-2 opacity-40" />
                  <p className="text-xs">
                    Preview space for <strong className="text-neutral-300">{activeSub.name}</strong>
                  </p>
                  <p className="text-[11px] mt-1 opacity-70">
                    Upload image to <code>public/images/</code> and add its path in <code>src/App.jsx</code>
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4">
              <h4 className="text-sm font-semibold text-white">{activeSub.name}</h4>
              <p className="mt-1.5 text-sm text-neutral-300 leading-relaxed">{activeSub.desc}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedPillar.tools.map((t, i) => (
                <span
                  key={i}
                  className="rounded-md border border-white/10 bg-neutral-950 px-2.5 py-1 text-xs text-neutral-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {activeSub.link && (
              <a
                href={activeSub.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-neutral-950 hover:bg-neutral-200 transition"
              >
                Open Live Link / Sample <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
