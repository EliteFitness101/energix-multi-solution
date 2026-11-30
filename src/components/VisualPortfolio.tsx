import heroArchitecture from "@/assets/hero-architecture.jpg";
import projectOne from "@/assets/project-1.jpg";
import projectTwo from "@/assets/project-2.jpg";
import projectThree from "@/assets/project-3.jpg";
import minimalistLiving from "@/assets/blog-minimalist-living.jpg";
import sustainableArchitecture from "@/assets/blog-sustainable-architecture.jpg";
import urbanPlanning from "@/assets/blog-urban-planning.jpg";
import { ArrowUpRight } from "lucide-react";

const visualReferences = [
  { image: heroArchitecture, title: "Architecture & the built environment", tag: "DESIGN · DELIVERY" },
  { image: projectOne, title: "Residential & mixed-use spaces", tag: "RESIDENTIAL · COMMERCIAL" },
  { image: projectTwo, title: "Project environments", tag: "PLANNING · COORDINATION" },
  { image: projectThree, title: "Spaces made for people", tag: "FIT-OUT · FACILITIES" },
  { image: sustainableArchitecture, title: "Sustainable building thinking", tag: "ENERGY · RESILIENCE" },
  { image: urbanPlanning, title: "Urban growth & infrastructure", tag: "CIVIL · DEVELOPMENT" },
  { image: minimalistLiving, title: "Modern living environments", tag: "PROPERTY · INTERIORS" },
];

export default function VisualPortfolio() {
  return (
    <section id="visual-world" className="relative overflow-hidden bg-[#e9e5dc] py-24 text-[#191a18] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-black/15 pb-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="text-[10px] tracking-[.28em] text-[#8e754a]">LOCAL KNOW-HOW · GLOBAL OUTLOOK</p>
            <h2 className="mt-5 max-w-4xl text-5xl font-light leading-[1.02] tracking-[-.055em] sm:text-7xl">
              Built around<br/><span className="font-medium">real-world needs.</span>
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-black/65">
              Nigeria-rooted and internationally minded. Energix brings property, construction, engineering,
              procurement and project coordination into one connected conversation.
            </p>
            <p className="mt-4 text-sm leading-7 text-black/50">
              We understand that every location has its own site conditions, approvals, supply realities,
              timelines and stakeholders. Our approach starts with the context on the ground and stays
              focused on clear communication from first brief to handover.
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visualReferences.map((item, index) => (
            <figure key={item.image} className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-[#d8d3c8] shadow-[0_12px_36px_rgba(20,20,18,.07)] ${index === 0 ? "sm:col-span-2 sm:row-span-2" : ""}`}>
              <img
                src={item.image}
                alt={item.title + " — representative visual reference"}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition duration-700 group-hover:scale-[1.035] ${index === 0 ? "min-h-[360px] sm:min-h-[560px]" : "aspect-[16/10]"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent"/>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[8px] font-semibold tracking-[.2em] text-[#e5d1a7]">{item.tag}</p>
                <h3 className="mt-2 max-w-sm text-xl font-medium leading-tight text-white sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-[8px] tracking-[.14em] text-white/55">REPRESENTATIVE VISUAL REFERENCE</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-[#b99a62]/30 bg-[#171917] p-7 text-[#f5f1e9] sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <p className="text-[9px] tracking-[.24em] text-[#d7bd89]">YOUR LOCATION. YOUR BRIEF. ONE CLEAR NEXT STEP.</p>
            <p className="mt-3 max-w-2xl text-xl font-light leading-8 sm:text-2xl">Tell us where the project is, what needs to happen and what a successful outcome looks like.</p>
          </div>
          <a href="#contact" className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#d7bd89] px-6 py-4 text-[10px] font-semibold tracking-[.16em] text-[#171917] transition hover:-translate-y-0.5 hover:bg-[#ead8b3]">
            DISCUSS YOUR PROJECT <ArrowUpRight size={15}/>
          </a>
        </div>
      </div>
    </section>
  );
}
