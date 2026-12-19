import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Globe,
  Video,
  Palette,
  Cpu,
  Layers,
  Mic,
  Calendar,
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
  ChevronRight
} from 'lucide-react';

// ==========================================
// DATA SECTION (EDIT YOUR LINKS & CONTENT HERE)
// ==========================================
const PROFILE = {
  name: 'Muhammad Gilar Helas Duta',
  role: 'AI Enthusiast & Digital Multimedia Specialist',
  location: 'Surakarta, Indonesia — Open to Relocation (Malaysia) & Remote',
  email: 'mailto:YOUR_EMAIL@gmail.com',
  whatsapp: 'https://wa.me/628XXXXXXXXXX',
  linkedin: 'https://linkedin.com/in/YOUR_LINKEDIN_HANDLE',
  github: 'https://github.com/YOUR_GITHUB_USERNAME',
  cvDrive: 'https://drive.google.com/YOUR_CV_LINK',
  portfolioDrive: 'https://drive.google.com/YOUR_PORTFOLIO_FOLDER_LINK',
  notion: 'https://notion.so/YOUR_NOTION_PAGE',
  liveWeb: 'https://www.centralsaktimotor.com',
  igCentral: 'https://instagram.com/centralsaktiofficial',
  igAgratama: 'https://instagram.com/centralsakti.agratama',
  igMegaban: 'https://instagram.com/megaban.id',
};

const METRICS = [
  { value: '30+', label: 'Campuses Spoken At', sub: 'Student Legislative Speaker' },
  { value: '64+', label: 'Motorcycle Models', sub: 'Live Web Catalog & Pricelist' },
  { value: '10+', label: 'Branches Tracked', sub: 'Automated KPI & Review Dashboards' },
  { value: '9:16', label: 'Motion & AI Reels', sub: 'Procedural Canvas & Audio Workflows' },
];

const CATEGORIES = [
  'All',
  'Digital & Physical Design',
  'Event Organizer',
  'Public Speaking',
  'Web & Data',
  'Video & AI',
];

const PROJECTS = [
  {
    id: 1,
    title: 'Central Sakti Web Catalog & Credit Simulator',
    category: 'Web & Data',
    client: 'Honda Central Sakti Group',
    role: 'Full-Stack Developer & Digital Lead',
    tools: ['React', 'Tailwind CSS', 'Supabase', 'Cloudflare Pages'],
    summary:
      'Built and launched www.centralsaktimotor.com showcasing 64 Honda motorcycle variants, interactive credit simulations, December 2026 regular pricelists, and live branch reviews.',
    impact: 'Centralized multi-branch product discovery and digital lead generation.',
    link: 'https://www.centralsaktimotor.com',
    accent: 'from-blue-500/20 to-cyan-500/10',
  },
  {
    id: 2,
    title: 'Multi-Branch Performance & Membership Dashboards',
    category: 'Web & Data',
    client: 'Honda Central Sakti (10 Branches)',
    role: 'Systems & Analytics Architect',
    tools: ['Google Apps Script', 'Looker Studio', 'Google Sheets', 'Apify'],
    summary:
      'Automated web dashboards tracking AHASS Membership activation, Google Review pacing across 10 branches, and Cekat.AI WhatsApp customer service analytics.',
    impact: 'Replaced manual branch reporting with real-time executive visibility.',
    link: '',
    accent: 'from-emerald-500/20 to-teal-500/10',
  },
  {
    id: 3,
    title: 'Physical Branding, Vendor & Print Collateral',
    category: 'Digital & Physical Design',
    client: 'Honda Central Sakti & Soto Gading 1',
    role: 'Graphic & Brand Designer',
    tools: ['Canva', 'Photoshop', 'CorelDraw', 'DTF / UV DTF'],
    summary:
      'End-to-end physical and digital asset production: 2027 corporate calendars (800 pcs), 4.8m umbul-umbul (100 pcs), brochures, X-banners, acrylic displays, Cotton Combed 24s/30s apparel, mugs, tissue boxes, and vendor signage.',
    impact: 'Cohesive omnichannel brand presence across dealerships, AHASS workshops, and co-branded partners.',
    link: '',
    accent: 'from-amber-500/20 to-orange-500/10',
  },
  {
    id: 4,
    title: 'TEDx UNS — Liaison Officer',
    category: 'Event Organizer',
    client: 'TEDx UNS',
    role: 'Liaison Officer (LO)',
    tools: ['Stakeholder Management', 'Run-of-Show', 'Logistics'],
    summary:
      'Managed end-to-end speaker coordination, schedules, hospitality, and stage readiness to deliver a seamless TEDx event experience.',
    impact: 'Zero-friction speaker transitions and strong partner satisfaction.',
    link: '',
    accent: 'from-rose-500/20 to-red-500/10',
  },
  {
    id: 5,
    title: 'Pelindo 3 Goes to Campus — Person in Charge',
    category: 'Event Organizer',
    client: 'Pelindo 3',
    role: 'Person in Charge (PIC)',
    tools: ['Project Leadership', 'Cross-Team Ops', 'Event Branding'],
    summary:
      'Led full event execution, venue flow, cross-functional committee coordination, and corporate stakeholder alignment for Pelindo 3’s campus roadshow.',
    impact: 'Delivered high student engagement and smooth corporate execution.',
    link: '',
    accent: 'from-indigo-500/20 to-blue-500/10',
  },
  {
    id: 6,
    title: 'Student Legislative Speaker (30+ Campuses)',
    category: 'Public Speaking',
    client: 'Central Java Universities',
    role: 'Keynote & Workshop Speaker',
    tools: ['Public Speaking', 'Policy Frameworks', 'Audience Engagement'],
    summary:
      'Delivered legislative, leadership, and organizational strategy talks across more than 30 university campuses in Central Java.',
    impact: 'Trusted communicator skilled at simplifying complex frameworks for large audiences.',
    link: '',
    accent: 'from-purple-500/20 to-fuchsia-500/10',
  },
  {
    id: 7,
    title: 'Rolling City Vario 125 Street & Branch Socializations',
    category: 'Event Organizer',
    client: 'Paguyuban Honda Soloraya & Central Sakti',
    role: 'Event Promoter & Lead Facilitator',
    tools: ['Event Branding', 'Video Recap', 'SOP Training'],
    summary:
      'Coordinated community event promos and recap videos for Honda Vario 125 Street Rolling City, plus led branch-wide online socialization on AHASS Membership, Google Reviews, and live streaming SOPs.',
    impact: 'Unified promotional standards across dealership teams and local riding communities.',
    link: '',
    accent: 'from-sky-500/20 to-blue-500/10',
  },
  {
    id: 8,
    title: '9:16 AI & Procedural Motion Graphic Reels',
    category: 'Video & AI',
    client: 'Mega Ban (@megaban.id) & Multi-Channel Lab',
    role: 'AI Video Workflow Engineer',
    tools: ['HTML5 Canvas', 'Claude', 'CapCut', 'Veo', 'HeyGen'],
    summary:
      'Engineered automated 1080×1920 vertical videos with synthesized sound effects, voiceover sync, and strict UI safe zones for automotive promos and faceless short-form channels.',
    impact: 'Cut short-form video turnaround time while keeping sharp, agency-grade layout discipline.',
    link: 'https://instagram.com/megaban.id',
    accent: 'from-violet-500/20 to-purple-500/10',
  },
];

const STACK = [
  {
    icon: Palette,
    title: 'Digital & Physical Design',
    items: ['Brochures, X-Banners & Calendars', 'Vendor & Partner Branding', 'Apparel (24s/30s) & DTF Merch', '3:4 & 9:16 Safe-Zone Layouts'],
  },
  {
    icon: Cpu,
    title: 'AI & Motion Automation',
    items: ['Generative AI Prompt Systems', 'HTML5 Canvas 9:16 Motion', 'HeyGen, Veo, Pippit & CapCut', 'Cekat.AI WhatsApp Automation'],
  },
  {
    icon: Layers,
    title: 'Event, Marketing & Ads',
    items: ['Meta Ads & Social Monitoring', 'Event Ops (LO & PIC)', 'KOL Screening & Juklak Promo', 'Local SEO & Google Reviews'],
  },
  {
    icon: Globe,
    title: 'Web & Data Systems',
    items: ['React, Vite & Tailwind CSS', 'Supabase & Cloudflare Pages', 'Google Apps Script Dashboards', 'Looker Studio & Apify'],
  },
];

// Live animated 9:16 canvas preview component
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

      // Animated subtle grid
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

      // Glowing orbs
      const orbX = w * 0.5 + Math.sin(t) * 35;
      const orbY = h * 0.45 + Math.cos(t * 0.8) * 40;
      const radial = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, 110);
      radial.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
      radial.addColorStop(0.5, 'rgba(99, 102, 241, 0.12)');
      radial.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, w, h);

      // Safe zone indicator lines
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(16, h * 0.14);
      ctx.lineTo(w - 16, h * 0.14);
      ctx.moveTo(16, h * 0.84);
      ctx.lineTo(w - 16, h * 0.84);
      ctx.stroke();
      ctx.setLineDash([]);

      // Soundwave bars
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
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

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
          Digital &amp; Physical Designer,{' '}
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            AI Creative,
          </span>{' '}
          Event Organizer &amp; Public Speaker.
        </h1>

        <p className="mt-6 max-w-2xl text-base md:text-lg text-neutral-400 leading-relaxed">
          I’m <strong className="text-white">{PROFILE.name}</strong>. I blend graphic design (print &amp; digital), automated AI video workflows, full-stack web catalogs, live event leadership (TEDx UNS, Pelindo 3), and public speaking across 30+ campuses in Central Java.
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

        {/* Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {METRICS.map((m, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/10 bg-neutral-900/50 p-5"
            >
              <div className="text-2xl md:text-3xl font-bold text-white">{m.value}</div>
              <div className="mt-1 text-sm font-medium text-sky-300">{m.label}</div>
              <div className="mt-0.5 text-xs text-neutral-500">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Flash View Showcase */}
      <section id="work" className="mx-auto max-w-6xl px-5 py-14 border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Flash View Showcase</h2>
            <p className="mt-1 text-sm text-neutral-400">
              Click any card to inspect the role, tools, and business impact.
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

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedProject(item)}
              className={`group text-left rounded-2xl border border-white/10 bg-gradient-to-br ${item.accent} p-6 hover:border-sky-400/50 transition flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-neutral-200">
                    {item.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-white transition" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-300">{item.client}</p>
                <p className="mt-3 text-sm text-neutral-300 line-clamp-3">
                  {item.summary}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.tools.slice(0, 3).map((t, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-white/10 bg-neutral-950/50 px-2 py-0.5 text-[11px] text-neutral-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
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
              Every frame is designed around strict TikTok &amp; Reels UI safe zones (10%–20% top/bottom margin) so headlines never get blocked by captions or icons. I combine <strong className="text-white">HTML5 Canvas, Claude, Veo, HeyGen, and CapCut</strong> to rapidly turn automotive promos and educational scripts into crisp vertical videos.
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
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-neutral-900/50 p-5"
              >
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
          <span>© 2026 {PROFILE.name}. Built with React, Tailwind CSS &amp; Cloudflare Pages.</span>
          <span>{PROFILE.location}</span>
        </footer>
      </section>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/15 bg-neutral-900 p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-sky-500/20 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
                  {selectedProject.category}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">{selectedProject.title}</h3>
                <p className="text-xs text-neutral-400 mt-1">
                  {selectedProject.client} • {selectedProject.role}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-full bg-white/10 p-2 text-neutral-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-sm text-neutral-300 leading-relaxed">
              {selectedProject.summary}
            </p>

            <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
              <strong>Impact:</strong> {selectedProject.impact}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {selectedProject.tools.map((t, i) => (
                <span
                  key={i}
                  className="rounded-md border border-white/10 bg-neutral-950 px-2.5 py-1 text-xs text-neutral-300"
                >
                  {t}
                </span>
              ))}
            </div>

            {selectedProject.link && (
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-semibold text-neutral-950 hover:bg-neutral-200 transition"
              >
                Open Live Link <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
