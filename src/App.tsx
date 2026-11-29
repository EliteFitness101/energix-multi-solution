import { useState } from "react";
import { ArrowUpRight, Menu, X, Building2, HardHat, DraftingCompass, Wrench, ShieldCheck, Layers3, MoveUpRight, CheckCircle2 } from "lucide-react";

const services = [
  { n: "01", icon: Building2, title: "Building Construction", body: "Coordinated building delivery, from early planning and site preparation through construction and handover." },
  { n: "02", icon: DraftingCompass, title: "Civil & Structural Works", body: "Practical civil and structural solutions aligned with project requirements, site conditions and applicable standards." },
  { n: "03", icon: Wrench, title: "Renovation & Fit-Out", body: "Thoughtful upgrades, refurbishment and fit-out works for spaces that need a new lease of life." },
  { n: "04", icon: HardHat, title: "Project Management", body: "Clear coordination of people, programme, materials and work stages to keep delivery organised." },
  { n: "05", icon: Layers3, title: "Engineering Solutions", body: "Integrated technical support and multidisciplinary coordination tailored to each project brief." },
  { n: "06", icon: ShieldCheck, title: "Procurement & Delivery", body: "Structured sourcing and delivery coordination for project materials, equipment and site needs." },
];

const principles = [
  ["01", "Understand the brief", "We begin by listening, clarifying scope, priorities, site conditions and expected outcomes."],
  ["02", "Plan with intent", "We shape a practical delivery approach with clear responsibilities, sequencing and communication."],
  ["03", "Coordinate the work", "We focus on disciplined site coordination, quality awareness and responsive project oversight."],
  ["04", "Close with clarity", "We work towards an orderly handover, with outstanding items and next steps clearly communicated."],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["Services", "#services"], ["Approach", "#approach"], ["About", "#about"], ["Contact", "#contact"]];

  return (
    <main className="min-h-screen bg-[#111211] text-[#f5f1e9] selection:bg-[#d4b77a] selection:text-[#111211]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111211]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3" onClick={closeMenu}>
            <span className="flex h-10 w-10 items-center justify-center border border-[#c8a86b]/70 text-[#d7bd89]"><span className="text-xl font-semibold tracking-tighter">E</span></span>
            <span className="leading-tight"><span className="block text-[13px] font-semibold tracking-[.22em]">ENERGIX</span><span className="mt-1 block text-[8px] tracking-[.24em] text-white/50">MULTI SOLUTION NIG LTD</span></span>
          </a>
          <nav className="hidden items-center gap-9 md:flex">
            {nav.map(([label, href]) => <a key={label} href={href} className="text-[10px] tracking-[.2em] text-white/65 transition hover:text-[#d7bd89]">{label.toUpperCase()}</a>)}
            <a href="#contact" className="group flex items-center gap-3 border border-[#c8a86b]/70 px-5 py-3 text-[10px] tracking-[.17em] text-[#e2ca9a] transition hover:bg-[#c8a86b] hover:text-[#111211]">START A PROJECT <ArrowUpRight size={14} /></a>
          </nav>
          <button aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)} className="text-white md:hidden">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 bg-[#111211] px-6 py-6 md:hidden">{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu} className="block border-b border-white/10 py-4 text-xs tracking-[.2em] text-white/75">{label.toUpperCase()}</a>)}<a href="#contact" onClick={closeMenu} className="mt-5 block bg-[#d7bd89] px-5 py-4 text-center text-xs tracking-[.18em] text-[#111211]">START A PROJECT ↗</a></nav>}
      </header>

      <section id="top" className="relative flex min-h-[760px] items-end overflow-hidden pt-28 sm:min-h-[850px] lg:min-h-[900px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(184,153,97,.22),transparent_38%),linear-gradient(120deg,#101210_8%,#27251f_54%,#111211_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0b] via-[#0b0c0b]/80 to-[#0b0c0b]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111211] via-transparent to-[#111211]/30" />
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 sm:pb-32 lg:px-12">
          <div className="max-w-5xl">
            <div className="mb-9 flex items-center gap-4 text-[9px] tracking-[.32em] text-[#d7bd89] sm:text-[10px]"><span className="h-px w-12 bg-[#d7bd89]" /> CONSTRUCTION · ENGINEERING · PROJECT DELIVERY</div>
            <h1 className="max-w-5xl text-[clamp(3.5rem,9vw,8.7rem)] font-light leading-[.92] tracking-[-.065em] text-white">BUILDING<br /><span className="font-medium text-[#d7bd89]">WHAT</span> MATTERS.</h1>
            <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-base leading-8 text-white/70 sm:text-lg">Energix Multi Solution Nig Ltd brings construction, engineering and project coordination together around one clear objective: delivering work with purpose, care and precision.</p>
              <a href="#services" className="group inline-flex w-fit items-center gap-5 border-b border-[#d7bd89] pb-3 text-[10px] tracking-[.2em] text-[#e5d1a7]">DISCOVER OUR CAPABILITIES <MoveUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
            </div>
          </div>
          <div className="mt-20 grid max-w-3xl grid-cols-3 border-t border-white/20 pt-5">
            <div><p className="text-[9px] tracking-[.2em] text-white/40">OUR FOCUS</p><p className="mt-2 text-xs text-white/80 sm:text-sm">Quality of work</p></div>
            <div><p className="text-[9px] tracking-[.2em] text-white/40">OUR METHOD</p><p className="mt-2 text-xs text-white/80 sm:text-sm">Clear coordination</p></div>
            <div><p className="text-[9px] tracking-[.2em] text-white/40">OUR COMMITMENT</p><p className="mt-2 text-xs text-white/80 sm:text-sm">Purposeful delivery</p></div>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#f0ede6] py-24 text-[#191a18] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 border-b border-black/15 pb-12 md:flex-row md:items-end">
            <div><p className="text-[10px] tracking-[.28em] text-[#8e754a]">WHAT WE DO</p><h2 className="mt-5 max-w-3xl text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">Solutions for<br />the <span className="font-medium">built world.</span></h2></div>
            <p className="max-w-sm text-sm leading-7 text-black/60">A multi-disciplinary service approach designed to support projects from early definition through coordinated execution.</p>
          </div>
          <div className="mt-8 grid gap-px bg-black/15 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ n, icon: Icon, title, body }) => <article key={n} className="group min-h-[270px] bg-[#f0ede6] p-7 transition hover:bg-white sm:p-9"><div className="flex items-start justify-between"><span className="text-[10px] tracking-[.2em] text-[#9b8152]">{n}</span><Icon size={23} strokeWidth={1.2} className="text-[#9b8152] transition group-hover:-translate-y-1" /></div><h3 className="mt-14 text-2xl font-medium tracking-[-.035em]">{title}</h3><p className="mt-4 max-w-sm text-sm leading-7 text-black/60">{body}</p></article>)}
          </div>
          <p className="mt-7 text-[10px] leading-5 text-black/45">Service scope is confirmed project by project and may be tailored to the client brief, site conditions and applicable requirements.</p>
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-[#171917] py-24 sm:py-32">
        <div className="absolute -right-20 top-20 h-[420px] w-[420px] rounded-full border border-[#d7bd89]/10" /><div className="absolute -right-5 top-36 h-[300px] w-[300px] rounded-full border border-[#d7bd89]/10" />
        <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-28 lg:px-12">
          <div><p className="text-[10px] tracking-[.28em] text-[#d7bd89]">ABOUT ENERGIX</p><h2 className="mt-6 text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">A practical<br />partner for<br /><span className="text-[#d7bd89]">big ideas.</span></h2></div>
          <div className="pt-2"><p className="text-xl font-light leading-9 text-white/85 sm:text-2xl">We approach every brief as a responsibility: understand the need, coordinate the right work and pursue a considered result.</p><p className="mt-8 text-sm leading-8 text-white/55">Energix Multi Solution Nig Ltd is presented here as a construction and multi-solution project partner. Our company profile, statutory credentials, operating locations and project references will be published when confirmed and approved.</p><div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/15 pt-8"><div><p className="text-[10px] tracking-[.2em] text-[#d7bd89]">OUR PRINCIPLE</p><p className="mt-3 text-lg">Work with purpose.</p></div><div><p className="text-[10px] tracking-[.2em] text-[#d7bd89]">OUR STANDARD</p><p className="mt-3 text-lg">Deliver with care.</p></div></div></div>
        </div>
      </section>

      <section id="approach" className="bg-[#d9d1c1] py-24 text-[#171917] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr]"><div><p className="text-[10px] tracking-[.28em] text-[#8e754a]">HOW WE WORK</p><h2 className="mt-6 text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">Intentional<br /><span className="font-medium">at every stage.</span></h2></div><p className="max-w-md self-end text-sm leading-7 text-black/60">A disciplined process helps align expectations, teams and delivery. The precise scope and controls are agreed for each engagement.</p></div>
          <div className="mt-16 border-t border-black/20">{principles.map(([n,title,body])=><div key={n} className="grid gap-4 border-b border-black/20 py-8 md:grid-cols-[90px_1fr_1.1fr] md:items-start"><span className="text-xs tracking-[.2em] text-[#8e754a]">{n}</span><h3 className="text-2xl font-medium tracking-[-.03em]">{title}</h3><p className="max-w-lg text-sm leading-7 text-black/60">{body}</p></div>)}</div>
        </div>
      </section>

      <section className="bg-[#111211] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 sm:flex-row sm:items-end"><div><p className="text-[10px] tracking-[.28em] text-[#d7bd89]">PROJECT EXPERIENCE</p><h2 className="mt-5 text-5xl font-light tracking-[-.055em] sm:text-7xl">Proof in the<br /><span className="text-[#d7bd89]">work itself.</span></h2></div><p className="max-w-sm text-sm leading-7 text-white/55">Our verified project portfolio is being prepared. Project names, images, locations and delivery details will appear here only after approval.</p></div>
          <div className="mt-10 grid gap-5 md:grid-cols-2"><div className="flex min-h-[260px] flex-col justify-between border border-white/15 p-8 sm:p-10"><span className="text-[10px] tracking-[.2em] text-[#d7bd89]">PORTFOLIO</span><div><h3 className="text-3xl font-light">A record built on<br />real delivery.</h3><p className="mt-4 text-sm text-white/45">Approved case studies coming soon.</p></div></div><div className="flex min-h-[260px] flex-col justify-between bg-[#1d211d] p-8 sm:p-10"><span className="text-[10px] tracking-[.2em] text-[#d7bd89]">YOUR PROJECT</span><div><h3 className="text-3xl font-light">Let's define<br />the next brief.</h3><a href="#contact" className="mt-6 inline-flex items-center gap-3 text-[10px] tracking-[.2em] text-[#e4ce9e]">START A CONVERSATION <ArrowUpRight size={15} /></a></div></div></div>
        </div>
      </section>

      <section id="contact" className="bg-[#eeeae1] py-24 text-[#171917] sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_.8fr] lg:gap-28 lg:px-12">
          <div><p className="text-[10px] tracking-[.28em] text-[#8e754a]">LET'S BUILD</p><h2 className="mt-6 text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">Have a project<br />in <span className="font-medium">mind?</span></h2><p className="mt-8 max-w-lg text-base leading-8 text-black/60">Tell us what you are planning, the work you need and where the project is located. We can then establish the right next conversation.</p></div>
          <div className="flex flex-col justify-between border-t border-black/20 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"><div><p className="text-[10px] tracking-[.2em] text-[#8e754a]">BUSINESS ENQUIRIES</p><h3 className="mt-5 text-2xl font-medium">Energix Multi Solution Nig Ltd</h3><p className="mt-4 max-w-sm text-sm leading-7 text-black/55">Official phone, email and office location will be added once confirmed by the company. No unverified contact details are published here.</p></div><div className="mt-14 border-t border-black/20 pt-6"><p className="text-[10px] tracking-[.2em] text-black/40">WEBSITE</p><p className="mt-2 text-sm">energix.resofit.fit</p></div></div>
        </div>
      </section>

      <footer className="bg-[#111211] px-5 py-8 text-white/45 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center"><div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center border border-[#c8a86b]/60 text-sm text-[#d7bd89]">E</span><span className="text-[10px] tracking-[.2em]">ENERGIX MULTI SOLUTION NIG LTD</span></div><p className="text-[10px]">© {new Date().getFullYear()} Energix Multi Solution Nig Ltd. All rights reserved.</p><a href="#top" className="flex items-center gap-2 text-[10px] tracking-[.15em] hover:text-[#d7bd89]">BACK TO TOP <ArrowUpRight size={13} /></a></div></footer>
    </main>
  );
}

export default App;
