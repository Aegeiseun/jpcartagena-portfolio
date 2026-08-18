import SectionHeading from "@/components/SectionHeading";
import ProjectCard, { type Project } from "./ProjectCard";

const PROJECTS: Project[] = [
  {
    name: "CATHODE LABS",
    description:
      "A cassette-futurist launch studio site with case-study cards, client testimonials, and a working booking calendar.",
    live: "https://cathode-labs.vercel.app/",
    github: "https://github.com/Aegeiseun/cathode-labs",
  },
  {
    name: "CASA LIMONE",
    description:
      "A boutique Positano hotel site with a video hero, room booking flow, and a hover-driven neighborhood guide.",
    live: "https://casa-limone-green.vercel.app/",
    github: "https://github.com/Aegeiseun/casa-limone",
  },
  {
    name: "THE LONE PEAK CLUB",
    description:
      "A private mountain residence club site with an editorial layout, image galleries, and a membership inquiry form.",
    live: "https://lone-peak-club.vercel.app/",
    github: "https://github.com/Aegeiseun/lone-peak-club",
  },
  {
    name: "SOLSTICE CAPITAL",
    description:
      "A crypto treasury company site with a live-data dashboard tracking staking yield, holdings, and SOL-per-share.",
    live: "https://solstice-capital.vercel.app/",
    github: "https://github.com/Aegeiseun/solstice-capital",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-crt-bg px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="03" title="PROJECTS" />
        <div className="grid gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
