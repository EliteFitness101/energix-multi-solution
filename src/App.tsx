import { useEffect, useRef, useState } from "react";
import VisualPortfolio from "@/components/VisualPortfolio";
import { ArrowUpRight, Menu, X, Building2, HardHat, DraftingCompass, Wrench, ShieldCheck, Layers3, MoveUpRight, MessageCircle, ChevronLeft, ChevronRight, Headphones } from "lucide-react";

const services = [
  { n: "01", icon: Building2, title: "Property Listings & Brokerage", body: "Curated residential, commercial, industrial and land listings, supported by buyer, seller and tenant enquiries." },
  { n: "02", icon: Building2, title: "Sales, Leasing & Rentals", body: "Property sales, commercial leasing, residential rentals and lease coordination across a range of property types." },
  { n: "03", icon: Layers3, title: "Estate & Property Management", body: "Structured estate operations, occupancy coordination, facilities oversight, maintenance planning and tenant support." },
  { n: "04", icon: DraftingCompass, title: "Property Investment & Development", body: "Investment enquiries, development opportunities and project partnerships supported by clear project information." },
  { n: "05", icon: Building2, title: "Residential & Commercial Construction", body: "Building delivery for homes, offices, retail spaces and mixed-use developments, from planning through handover." },
  { n: "06", icon: HardHat, title: "Civil, Structural & Industrial Works", body: "Civil infrastructure, structural works, industrial buildings, warehouses and factory construction." },
  { n: "07", icon: Wrench, title: "Renovation, Fit-Out & Facilities", body: "Refurbishment, interior fit-outs, commercial upgrades and ongoing building maintenance." },
  { n: "08", icon: Layers3, title: "Gym & Wellness Facility Construction", body: "Purpose-designed gyms, fitness studios and wellness spaces, including layout, fit-out and equipment coordination." },
  { n: "09", icon: ShieldCheck, title: "Solar & Renewable Energy", body: "Solar equipment sourcing and importation, sales, system design, installation and maintenance coordination." },
  { n: "10", icon: ShieldCheck, title: "Security & Surveillance Systems", body: "Security gadgets, CCTV, video surveillance, access control, alarms and integrated building-security solutions." },
  { n: "11", icon: Wrench, title: "Procurement, Import & Supply", body: "Local and international sourcing, equipment importation, materials supply and delivery coordination." },
  { n: "12", icon: MoveUpRight, title: "Omnichannel Business Support", body: "Connected customer journeys for enquiries, property discovery, viewing requests, quotations, service bookings and follow-up." },
];
const heroVideo = "https://ab2ttlkn9no0tuoa.public.blob.vercel-storage.com/energix/hero/Construction_teams_working_on_site_1f9d8dab.mp4";
const portfolioVideos = [
  { src: "https://ab2ttlkn9no0tuoa.public.blob.vercel-storage.com/energix/portfolio/543bf083-54f5-46d0-9279-ec4e71e19eaf.mov", label: "Portfolio film 01" },
  { src: "https://ab2ttlkn9no0tuoa.public.blob.vercel-storage.com/energix/portfolio/b0584521-ba91-4c54-a60f-4c8d139966ca.mov", label: "Portfolio film 02" },
  { src: "https://ab2ttlkn9no0tuoa.public.blob.vercel-storage.com/energix/portfolio/d9bbaa70-b1a0-483f-b766-753b17413a16.mov", label: "Portfolio film 03" },
  { src: "https://ab2ttlkn9no0tuoa.public.blob.vercel-storage.com/energix/portfolio/de309941-7ea2-4d06-a9bc-37f70bcd9226.mov", label: "Portfolio film 04" },
];
const steps = [
  ["01", "Understand the brief", "Clarify scope, priorities, site conditions and expected outcomes."],
  ["02", "Plan with intent", "Set a practical delivery approach, responsibilities and sequencing."],
  ["03", "Coordinate the work", "Maintain disciplined site coordination, quality awareness and oversight."],
  ["04", "Close with clarity", "Work towards an orderly handover and communicate outstanding items."],
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroSoundOn, setHeroSoundOn] = useState(false);
  const [activePortfolio, setActivePortfolio] = useState(0);
  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    video.volume = 0.33;
    video.muted = !heroSoundOn;
    if (heroSoundOn) video.play().catch(() => setHeroSoundOn(false));
  }, [heroSoundOn]);
  useEffect(() => {
    let unlocked = false;
    const attemptSound = () => {
      if (unlocked) return;
      const video = heroVideoRef.current;
      if (!video) return;
      video.volume = 0.33;
      video.muted = false;
      video.play().then(() => {
        unlocked = true;
        setHeroSoundOn(true);
      }).catch(() => {
        video.muted = true;
      });
    };
    const events: Array<keyof WindowEventMap> = ["pointerdown", "touchstart", "keydown", "wheel", "scroll"];
    events.forEach((eventName) => window.addEventListener(eventName, attemptSound, { passive: true, once: false }));
    document.addEventListener("visibilitychange", attemptSound);
    const delayedAttempt = window.setTimeout(attemptSound, 3000);
    return () => {
      window.clearTimeout(delayedAttempt);
      events.forEach((eventName) => window.removeEventListener(eventName, attemptSound));
      document.removeEventListener("visibilitychange", attemptSound);
    };
  }, []);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryService, setEnquiryService] = useState("Property Listings & Brokerage");
  const [enquiryBrief, setEnquiryBrief] = useState("");
  const [chatSessionToken] = useState(() => {
    const storageKey = "energix.chatb2k.session.v1";
    let token = localStorage.getItem(storageKey);
    if (!token) {
      const bytes = new Uint8Array(48);
      crypto.getRandomValues(bytes);
      token = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
      localStorage.setItem(storageKey, token);
    }
    return token;
  });
  const [chatConversationId, setChatConversationId] = useState(() => localStorage.getItem("energix.chatb2k.conversation.v1") || "");
  const [chatMessages, setChatMessages] = useState<{role:"user"|"assistant";content:string}[]>([
    { role: "assistant", content: "Welcome to Energix. I’m Mavia, your ChatB2K Omni concierge. Tell me what you’re planning and I’ll help you take the next step." }
  ]);
  const [chatDraft, setChatDraft] = useState("");
  const [chatSending, setChatSending] = useState(false);
  const [chatError, setChatError] = useState("");
  const [chatHistoryLoaded, setChatHistoryLoaded] = useState(false);
  const chatEndpoint = "https://vbqjvmnhdtdhmeeudqnn.supabase.co/functions/v1/chatb2k-live-assistant";
  useEffect(() => {
    if (!assistantOpen || chatHistoryLoaded) return;
    if (!chatConversationId) { setChatHistoryLoaded(true); return; }
    let cancelled = false;
    fetch(chatEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "history", persona: "mavia", session_token: chatSessionToken, conversation_id: chatConversationId }),
      cache: "no-store"
    }).then(async (response) => {
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Conversation history is unavailable.");
      if (!cancelled && Array.isArray(payload.messages) && payload.messages.length) {
        setChatMessages(payload.messages.map((item:{role:"user"|"assistant";content:string}) => ({ role:item.role, content:item.content })));
      }
    }).catch((error) => {
      if (!cancelled) setChatError(error instanceof Error ? error.message : "Conversation history could not be loaded.");
    }).finally(() => {
      if (!cancelled) setChatHistoryLoaded(true);
    });
    return () => { cancelled = true; };
  }, [assistantOpen, chatHistoryLoaded, chatConversationId, chatSessionToken]);
  const sendChatMessage = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = chatDraft.trim();
    if (!message || chatSending) return;
    setChatSending(true);
    setChatError("");
    try {
      const response = await fetch(chatEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, persona: "mavia", session_token: chatSessionToken, conversation_id: chatConversationId || undefined, channel: "web" }),
        cache: "no-store"
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok || payload.persisted !== true) throw new Error(payload.error || "The concierge could not complete your message. Please retry.");
      if (payload.conversation_id) {
        setChatConversationId(payload.conversation_id);
        localStorage.setItem("energix.chatb2k.conversation.v1", payload.conversation_id);
      }
      setChatMessages((current) => [...current, { role:"user", content:message }, { role:"assistant", content:payload.reply }]);
      setChatDraft("");
    } catch (error) {
      setChatError(error instanceof Error ? error.message : "Message could not be sent. Please try again.");
    } finally {
      setChatSending(false);
    }
  };
  const nav = [["Home", "#top"], ["Services", "#services"], ["Environments", "#visual-world"], ["Approach", "#approach"], ["About", "#about"], ["Projects", "#projects"], ["Contact", "#contact"]];
  const whatsappMessage = [
    "Hello Energix Multi Solution Nig Ltd.",
    "I would like to make a project enquiry.",
    "Name: " + enquiryName,
    "Phone: " + enquiryPhone,
    "Email: " + (enquiryEmail || "Not provided"),
    "Service: " + enquiryService,
    "Brief: " + enquiryBrief,
    "Source: energix.resofit.fit concierge"
  ].join("\n");
  const whatsappHref = "https://wa.me/2348132255842?text=" + encodeURIComponent(whatsappMessage);
  return (
    <main id="top" className="min-h-screen bg-[#111211] text-[#f5f1e9]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#111211]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <span className="flex h-10 w-10 items-center justify-center border border-[#c8a86b]/70 text-xl font-semibold text-[#d7bd89]">E</span>
            <span><span className="block text-[13px] font-semibold tracking-[.22em]">ENERGIX</span><span className="mt-1 block text-[8px] tracking-[.24em] text-white/50">MULTI SOLUTION NIG LTD</span></span>
          </a>
          <nav className="hidden items-center gap-9 md:flex">{nav.map(([label, href]) => <a key={label} href={href} className="text-[10px] tracking-[.2em] text-white/65 transition hover:text-[#d7bd89]">{label.toUpperCase()}</a>)}<a href="#contact" className="inline-flex items-center gap-3 rounded-full border border-[#d7bd89]/70 bg-[#d7bd89] px-6 py-3.5 text-[10px] font-semibold tracking-[.16em] text-[#171917] shadow-[0_8px_28px_rgba(215,189,137,.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ead8b3] hover:shadow-[0_12px_34px_rgba(215,189,137,.24)]">START A PROJECT <ArrowUpRight size={14}/></a></nav>
          <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#d7bd89]/60 hover:text-[#d7bd89] md:hidden">{open ? <X/> : <Menu/>}</button>
        </div>
        {open && <nav className="border-t border-white/10 bg-[#111211] px-6 py-5 md:hidden">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="my-1 block rounded-xl px-4 py-4 text-xs tracking-[.2em] text-white/75 transition hover:bg-white/5 hover:text-[#e5d1a7]">{label.toUpperCase()}</a>)}</nav>}
      </header>

      <section className="relative flex min-h-[760px] items-end overflow-hidden bg-[#111211] pt-32">
        <video ref={heroVideoRef} aria-label="Energix construction team at work" className="absolute inset-0 h-full w-full object-cover object-center opacity-55" src={heroVideo} autoPlay muted loop playsInline preload="metadata" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#111211]/95 via-[#111211]/65 to-[#111211]/25" />
        <div className="absolute inset-0 opacity-40" style={{backgroundImage:"linear-gradient(90deg,transparent 49.8%,rgba(215,189,137,.12) 50%,transparent 50.2%),linear-gradient(rgba(215,189,137,.08) 1px,transparent 1px)",backgroundSize:"120px 120px"}}/>
        <div className="absolute inset-0 bg-gradient-to-t from-[#111211] via-transparent to-[#111211]/30"/>
        <button type="button" onClick={() => {
          const video = heroVideoRef.current;
          if (!video) return;
          if (heroSoundOn) {
            video.muted = true;
            setHeroSoundOn(false);
          } else {
            video.volume = 0.33;
            video.muted = false;
            video.play().then(() => setHeroSoundOn(true)).catch(() => {
              video.muted = true;
              setHeroSoundOn(false);
            });
          }
        }} aria-label={heroSoundOn ? "Mute hero video" : "Enable hero video sound"} className="absolute right-5 top-28 z-10 inline-flex items-center gap-2 rounded-full border border-[#d7bd89]/55 bg-[#111211]/75 px-4 py-2.5 text-[9px] tracking-[.16em] text-[#f0dfbd] backdrop-blur-md sm:right-8 lg:right-12">
          {heroSoundOn ? "SOUND ON · 33%" : "ENABLE SOUND · 33%"}
        </button>
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12">
          <div className="mb-9 flex items-center gap-4 text-[9px] tracking-[.32em] text-[#d7bd89] sm:text-[10px]"><span className="h-px w-12 bg-[#d7bd89]"/> CONSTRUCTION · ENGINEERING · PROJECT DELIVERY</div>
          <h1 className="max-w-5xl text-[clamp(3.5rem,9vw,8.7rem)] font-light leading-[.92] tracking-[-.065em] text-white">BUILDING<br/><span className="font-medium text-[#d7bd89]">WHAT</span> MATTERS.</h1>
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-base leading-8 text-white/70 sm:text-lg">Energix Multi Solution Nig Ltd brings construction, engineering and project coordination together around one clear objective: delivering work with purpose, care and precision.</p>
            <a href="#services" className="inline-flex w-fit items-center gap-4 rounded-full border border-[#d7bd89]/60 bg-white/[.04] px-6 py-4 text-[10px] tracking-[.18em] text-[#f0dfbd] shadow-[0_8px_30px_rgba(0,0,0,.18)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d7bd89] hover:bg-[#d7bd89] hover:text-[#171917]">DISCOVER OUR CAPABILITIES <MoveUpRight size={17}/></a>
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
            <div><p className="text-[10px] tracking-[.28em] text-[#8e754a]">WHAT WE DO</p><h2 className="mt-5 max-w-3xl text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">Solutions for<br/>the <span className="font-medium">built world.</span></h2></div>
            <p className="max-w-sm text-sm leading-7 text-black/60">A considered, multi-disciplinary approach that brings clarity to complex briefs and momentum to every stage of delivery.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(({n,icon:Icon,title,body}) => <article key={n} className="group min-h-[270px] rounded-2xl border border-black/[.08] bg-[#f6f3ed] p-7 shadow-[0_8px_28px_rgba(20,20,18,.035)] transition-all duration-500 hover:-translate-y-1 hover:border-[#b99a62]/40 hover:bg-white hover:shadow-[0_18px_44px_rgba(20,20,18,.09)] sm:p-9"><div className="flex items-start justify-between"><span className="text-[10px] tracking-[.2em] text-[#9b8152]">{n}</span><Icon size={23} strokeWidth={1.2} className="text-[#9b8152]"/></div><h3 className="mt-14 text-2xl font-medium tracking-[-.035em]">{title}</h3><p className="mt-4 max-w-sm text-sm leading-7 text-black/60">{body}</p></article>)}</div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#b99a62]/30 bg-[#191c19] p-8 text-[#f5f1e9] shadow-[0_18px_50px_rgba(20,20,18,.12)] sm:p-10"><div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end"><div><p className="text-[10px] tracking-[.28em] text-[#d7bd89]">ONE CONNECTED EXPERIENCE</p><h3 className="mt-4 max-w-2xl text-3xl font-light leading-tight tracking-[-.04em] sm:text-4xl">From first discovery to lasting service.</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">Energix is designed around a connected customer journey, with ChatB2K Omni as the omnichannel engagement layer for property enquiries, viewing requests, investment leads, quotations, bookings, service requests and follow-up across connected channels.</p></div><div className="flex flex-col gap-3 border-t border-white/15 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"><p className="text-[9px] tracking-[.22em] text-[#d7bd89]">ENERGIX × CHATB2K OMNI</p><p className="text-sm leading-7 text-white/65">A unified front door for customers, partners, tenants and project stakeholders.</p><a href="#contact" className="mt-2 inline-flex w-fit items-center gap-3 rounded-full border border-[#d7bd89]/60 bg-[#d7bd89] px-6 py-3.5 text-[10px] font-semibold tracking-[.16em] text-[#171917] transition hover:-translate-y-0.5 hover:bg-[#ead8b3]">START A CONVERSATION <ArrowUpRight size={14}/></a></div></div></div>
          
        </div>
      </section>

      <section id="about" className="relative overflow-hidden bg-[#171917] py-24 sm:py-32">
        <div className="absolute -right-20 top-20 h-[420px] w-[420px] rounded-full border border-[#d7bd89]/10"/><div className="absolute -right-5 top-36 h-[300px] w-[300px] rounded-full border border-[#d7bd89]/10"/>
        <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-28 lg:px-12">
          <div><p className="text-[10px] tracking-[.28em] text-[#d7bd89]">ABOUT ENERGIX</p><h2 className="mt-6 text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">A practical<br/>partner for<br/><span className="text-[#d7bd89]">big ideas.</span></h2></div>
          <div className="pt-2"><p className="text-xl font-light leading-9 text-white/85 sm:text-2xl">We approach every brief as a responsibility: understand the need, coordinate the right work and keep delivery focused on the outcome.</p><p className="mt-8 max-w-xl text-sm leading-8 text-white/50">Our work is shaped by close coordination, considered planning and a clear understanding of each project’s priorities. We bring the right focus to the brief, the site and the people responsible for delivery.</p><div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-7"><div><p className="text-[9px] tracking-[.2em] text-white/40">OUR FOCUS</p><p className="mt-2 text-sm">Responsible delivery</p></div><div><p className="text-[9px] tracking-[.2em] text-white/40">OUR STANDARD</p><p className="mt-2 text-sm">Clear communication</p></div></div></div>
        </div>
      </section>

      <VisualPortfolio />

      <section id="approach" className="bg-[#e8e4da] py-24 text-[#191a18] sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><p className="text-[10px] tracking-[.28em] text-[#8e754a]">HOW WE WORK</p><div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end"><h2 className="max-w-2xl text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">Good work starts<br/>with <span className="font-medium">good process.</span></h2><p className="max-w-sm text-sm leading-7 text-black/55">A considered sequence helps teams stay aligned from first conversation to final handover.</p></div><div className="mt-16 grid border-t border-black/20 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([n,title,body]) => <article key={n} className="border-b border-black/20 py-8 pr-7 sm:border-r sm:px-6 lg:first:pl-0"><p className="text-[10px] tracking-[.2em] text-[#9b8152]">{n}</p><h3 className="mt-12 text-xl font-medium">{title}</h3><p className="mt-4 text-sm leading-7 text-black/55">{body}</p></article>)}</div></div>
      </section>

      <section id="projects" className="bg-[#111211] py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 sm:flex-row sm:items-end">
            <div><p className="text-[10px] tracking-[.28em] text-[#d7bd89]">ENERGIX PORTFOLIO</p><h2 className="mt-5 text-5xl font-light tracking-[-.055em] sm:text-7xl">The work.<br/><span className="text-[#d7bd89]">In motion.</span></h2></div>
            <p className="max-w-sm text-sm leading-7 text-white/55">A visual selection from the Energix portfolio, presented in original supplied footage.</p>
          </div>
          <div className="mt-10 overflow-hidden rounded-[26px] border border-[#d7bd89]/25 bg-[#191c19] shadow-[0_28px_80px_rgba(0,0,0,.35)]">
            <div className="relative aspect-[16/10] overflow-hidden bg-black sm:aspect-[16/8]">
              <video key={portfolioVideos[activePortfolio].src} src={portfolioVideos[activePortfolio].src} aria-label={portfolioVideos[activePortfolio].label} className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15"/>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
                <div><p className="text-[9px] tracking-[.22em] text-[#e5d1a7]">PROJECT PORTFOLIO</p><p className="mt-2 text-xl font-light text-white sm:text-3xl">{portfolioVideos[activePortfolio].label}</p></div>
                <div className="flex shrink-0 gap-2">
                  <button type="button" aria-label="Previous portfolio video" onClick={() => setActivePortfolio((current) => (current + portfolioVideos.length - 1) % portfolioVideos.length)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-md transition hover:border-[#d7bd89] hover:text-[#e5d1a7]"><ChevronLeft size={18}/></button>
                  <button type="button" aria-label="Next portfolio video" onClick={() => setActivePortfolio((current) => (current + 1) % portfolioVideos.length)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-black/35 text-white backdrop-blur-md transition hover:border-[#d7bd89] hover:text-[#e5d1a7]"><ChevronRight size={18}/></button>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4 sm:px-8">
              <div className="flex gap-2">
                {portfolioVideos.map((video, index) => <button key={video.src} type="button" aria-label={`Show ${video.label}`} aria-pressed={activePortfolio === index} onClick={() => setActivePortfolio(index)} className={`h-2 rounded-full transition-all ${activePortfolio === index ? "w-9 bg-[#d7bd89]" : "w-2 bg-white/30 hover:bg-white/60"}`}/>)}
              </div>
              <p className="text-[9px] tracking-[.18em] text-white/40">FOOTAGE {String(activePortfolio + 1).padStart(2, "0")} / {String(portfolioVideos.length).padStart(2, "0")} · AUTOPLAY LOOP</p>
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-4">
            {portfolioVideos.map((video, index) => <button key={video.src} type="button" onClick={() => setActivePortfolio(index)} aria-pressed={activePortfolio === index} className={`group relative overflow-hidden rounded-xl border text-left transition ${activePortfolio === index ? "border-[#d7bd89]/80" : "border-white/10 hover:border-[#d7bd89]/45"}`}>
              <video src={video.src} aria-hidden="true" className="aspect-[16/10] w-full object-cover opacity-75 transition group-hover:opacity-100" muted loop autoPlay playsInline preload="metadata"/>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-8 text-[9px] tracking-[.16em] text-white">{video.label.toUpperCase()}</span>
            </button>)}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#eeeae1] py-24 text-[#171917] sm:py-32"><div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_.8fr] lg:gap-28 lg:px-12"><div><p className="text-[10px] tracking-[.28em] text-[#8e754a]">LET'S BUILD</p><h2 className="mt-6 text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">Have a project<br/>in <span className="font-medium">mind?</span></h2><p className="mt-8 max-w-lg text-base leading-8 text-black/60">Every strong project begins with a clear brief. Bring us your vision, scope and ambitions; let’s shape the right way forward.</p></div><div className="flex flex-col justify-between border-t border-black/20 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"><div><p className="text-[10px] tracking-[.2em] text-[#8e754a]">LET’S START A CONVERSATION</p><h3 className="mt-5 text-2xl font-medium">A considered start.<br/>A stronger outcome.</h3><p className="mt-4 max-w-sm text-sm leading-7 text-black/55">Explore our capabilities and approach, then connect with the Energix team through your established business channel.</p></div><div className="mt-14 rounded-2xl border border-black/10 bg-white/55 p-6 shadow-[0_12px_35px_rgba(20,20,18,.05)]"><p className="text-[10px] tracking-[.2em] text-black/40">WEBSITE</p><p className="mt-2 text-sm">energix.resofit.fit</p></div></div></div></section>

      <footer className="bg-[#111211] px-5 py-8 text-white/40 sm:px-8 lg:px-12"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 text-[9px] tracking-[.18em] sm:flex-row"><span>© {new Date().getFullYear()} ENERGIX MULTI SOLUTION NIG LTD</span><a href="#top" className="text-[#d7bd89]">BACK TO TOP ↑</a><span>CONSTRUCTION · ENGINEERING · DELIVERY</span></div></footer>

      <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
        {assistantOpen && <section role="dialog" aria-modal="false" aria-label="Energix concierge panel" className="flex max-h-[min(76vh,680px)] w-[min(92vw,410px)] flex-col overflow-hidden rounded-[26px] border border-[#d7bd89]/30 bg-[#151815] text-[#f5f1e9] shadow-[0_28px_100px_rgba(0,0,0,.55)]">
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#22251f] to-[#151815] px-5 py-5">
            <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d7bd89]/40 bg-[#d7bd89]/10 text-[#e5d1a7]"><Headphones size={20}/></span><div><p className="text-[10px] font-semibold tracking-[.2em] text-[#e5d1a7]">ENERGIX CONCIERGE</p><p className="mt-1 text-[11px] text-white/45">Property · Projects · Solutions</p></div></div>
            <button type="button" aria-label="Close concierge panel" onClick={() => setAssistantOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/65 transition hover:border-[#d7bd89]/50 hover:text-white"><X size={17}/></button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <div className="rounded-2xl border border-white/10 bg-white/[.035] p-4">
              <p className="text-sm font-medium">Welcome to Energix.</p>
              <p className="mt-2 text-xs leading-6 text-white/55">Explore the business, ask a question or start a project brief. Mavia can help route your enquiry across Energix services.</p>
            </div>
            <div className="mt-4 rounded-2xl border border-[#d7bd89]/20 bg-black/20 p-4">
              <div className="mb-3 flex items-center justify-between"><p className="text-[9px] font-semibold tracking-[.2em] text-[#e5d1a7]">CHATB2K OMNI · MAVIA</p><span className="flex items-center gap-1.5 text-[8px] tracking-[.12em] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/> LIVE</span></div>
              <div className="max-h-52 space-y-3 overflow-y-auto pr-1">
                {chatMessages.map((item,index)=><div key={index} className={"max-w-[94%] rounded-xl px-3 py-2.5 "+(item.role==="user"?"ml-auto border border-[#d7bd89]/25 bg-[#d7bd89]/10":"border border-white/[.07] bg-white/[.045]")}>
                  <p className="mb-1 text-[8px] tracking-[.16em] text-[#d7bd89]">{item.role==="user"?"YOU":"MAVIA"}</p>
                  <p className="whitespace-pre-wrap text-[11px] leading-5 text-white/80">{item.content}</p>
                </div>)}
                {chatSending && <p className="text-[10px] text-[#e5d1a7]/70">Mavia is preparing a response…</p>}
              </div>
              <form onSubmit={sendChatMessage} className="mt-3 flex items-end gap-2 border-t border-white/10 pt-3">
                <textarea value={chatDraft} onChange={(event)=>setChatDraft(event.target.value)} maxLength={2000} rows={2} placeholder="Ask about a property, project or service…" className="min-w-0 flex-1 resize-none rounded-xl border border-white/10 bg-white/[.045] px-3 py-2.5 text-[11px] leading-5 text-white outline-none placeholder:text-white/30 focus:border-[#d7bd89]/50" />
                <button type="submit" disabled={!chatDraft.trim()||chatSending} aria-label="Send message to Mavia" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d7bd89] text-[#171917] transition hover:bg-[#ead8b3] disabled:cursor-not-allowed disabled:opacity-40"><ArrowUpRight size={17}/></button>
              </form>
              {chatError && <p role="status" className="mt-2 text-[9px] leading-4 text-rose-200/80">{chatError}</p>}
              <p className="mt-2 text-center text-[8px] tracking-[.08em] text-white/30">Conversation history is saved for return visits on this browser.</p>
            </div>
            <p className="mb-3 mt-6 text-[9px] tracking-[.2em] text-[#d7bd89]">QUICK NAVIGATION</p>
            <div className="grid grid-cols-2 gap-2">
              {nav.map(([label,href])=><a key={label} href={href} onClick={()=>setAssistantOpen(false)} className="flex items-center justify-between rounded-xl border border-white/[.08] bg-white/[.025] px-3 py-3 text-[11px] text-white/75 transition hover:border-[#d7bd89]/35 hover:text-[#f5e6c7]"><span>{label}</span><ChevronRight size={14} className="text-[#d7bd89]/65"/></a>)}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-[9px] tracking-[.2em] text-[#d7bd89]">START A PROJECT ENQUIRY</p>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-400/[.07] px-2.5 py-1 text-[8px] tracking-[.12em] text-emerald-200">WHATSAPP HANDOFF</span>
            </div>
            <form className="mt-3 grid gap-3" onSubmit={(event)=>event.preventDefault()}>
              <label className="grid gap-1.5 text-[10px] text-white/55">Full name
                <input required autoComplete="name" value={enquiryName} onChange={(event)=>setEnquiryName(event.target.value)} placeholder="Your name" className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-[#d7bd89]/60"/>
              </label>
              <label className="grid gap-1.5 text-[10px] text-white/55">Phone / WhatsApp
                <input required type="tel" autoComplete="tel" value={enquiryPhone} onChange={(event)=>setEnquiryPhone(event.target.value)} placeholder="+234…" className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-[#d7bd89]/60"/>
              </label>
              <label className="grid gap-1.5 text-[10px] text-white/55">Email <span className="text-white/30">(optional)</span>
                <input type="email" autoComplete="email" value={enquiryEmail} onChange={(event)=>setEnquiryEmail(event.target.value)} placeholder="you@example.com" className="w-full rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-xs text-white outline-none placeholder:text-white/25 focus:border-[#d7bd89]/60"/>
              </label>
              <label className="grid gap-1.5 text-[10px] text-white/55">What do you need?
                <select value={enquiryService} onChange={(event)=>setEnquiryService(event.target.value)} className="w-full rounded-xl border border-white/10 bg-[#20231f] px-3 py-3 text-xs text-white outline-none focus:border-[#d7bd89]/60">
                  {services.map((service)=><option key={service.n} value={service.title}>{service.title}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-[10px] text-white/55">Project brief
                <textarea required rows={4} value={enquiryBrief} onChange={(event)=>setEnquiryBrief(event.target.value)} placeholder="Tell us about your project, location, scope and timeline…" className="w-full resize-y rounded-xl border border-white/10 bg-black/25 px-3 py-3 text-xs leading-5 text-white outline-none placeholder:text-white/25 focus:border-[#d7bd89]/60"/>
              </label>
              <a href={whatsappHref} target="_blank" rel="noreferrer" onClick={(event)=>{if(!enquiryName.trim()||!enquiryPhone.trim()||!enquiryBrief.trim()){event.preventDefault();return;}setAssistantOpen(false);}} className={"mt-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[10px] font-semibold tracking-[.14em] text-[#171917] transition "+(enquiryName.trim()&&enquiryPhone.trim()&&enquiryBrief.trim()?"bg-[#d7bd89] hover:bg-[#ead8b3]":"cursor-not-allowed bg-[#d7bd89]/40")}>SEND ENQUIRY ON WHATSAPP <ArrowUpRight size={14}/></a>
              <p className="text-center text-[9px] leading-5 text-white/35">Your message opens in WhatsApp for review and sending. No message is sent until you press Send in WhatsApp.</p>
            </form>
          </div>
          <div className="border-t border-white/10 px-5 py-3 text-center text-[9px] tracking-[.12em] text-white/35">ENERGIX MULTI SOLUTION NIG LTD</div>
        </section>}
        <button type="button" aria-expanded={assistantOpen} aria-label={assistantOpen ? "Close Energix concierge" : "Open Energix concierge"} onClick={() => setAssistantOpen(!assistantOpen)} className="group flex items-center gap-3 rounded-full border border-[#e2c995]/60 bg-[#d7bd89] py-3 pl-5 pr-3 text-[#171917] shadow-[0_12px_36px_rgba(0,0,0,.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ead8b3] hover:shadow-[0_18px_44px_rgba(0,0,0,.42)]"><span className="text-[10px] font-semibold tracking-[.15em]">{assistantOpen ? "CLOSE" : "HOW CAN WE HELP?"}</span><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171917] text-[#e5d1a7]">{assistantOpen ? <X size={18}/> : <MessageCircle size={19}/>}</span></button>
      </div>
    </main>
  );
}
