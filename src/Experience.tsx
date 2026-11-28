import Reveal from './components/Reveal';

interface ExperienceItem {
  name: string;
  startDate: string;
  endDate: string;
  position: string;
  image: string;
  bullets: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    name: "Linde",
    startDate: "May 2026",
    endDate: "Present",
    position: "Computer Systems Intern",
    image: "/Linde.jpg",
    bullets: [
      "Collaborated with a data scientist to design and deploy a full-stack production forecasting tool that saves ∼$40k/year in time savings for plant managers and ∼$200k/year from increased production schedule efficiency",
      "Built solo with ASP.NET REST API backend and a React + TypeScript frontend, backed by PostgreSQL. Containerized with Podman and deployed to Azure Kubernetes Service"
    ],
  },
  {
    name: "Accessible Learning Labs",
    startDate: "Jan 2026",
    endDate: "Present",
    position: "Software Engineer Team Lead",
    image: "/ALL.svg",
    bullets: [
      "Lead a team of 3 software engineers using Agile methodologies to design and implement educational labs on AI bias and hallucinations",
      "Architected and developed full-stack features using React, Node.js, and PostgreSQL for deployment across 9 academic institutions",
    ],
  },
  {
    name: "Rochester Regional Health",
    startDate: "Aug 2025",
    endDate: "Jan 2026",
    position: "Software Engineer Co-op",
    image: "/RRH.svg",
    bullets: [
      "Implemented CI/CD automation (GitHub Actions, RenovateBot, NUnit), cutting maintenance effort by 15–20%",
      "Refactored and optimized 30+ .NET services, reducing backend execution time by 60%+ on critical paths",
      "Consistently delivered sprint work 20–40% ahead of estimates",
    ],
  },
  {
    name: "Accessible Learning Labs",
    startDate: "Jan 2025",
    endDate: "Jan 2026",
    position: "Software Engineer",
    image: "/ALL.svg",
    bullets: [
      "Built a research web platform (React, Node.js, PostgreSQL) used by 600+ participants and adopted for recurring studies",
      "Presented at CCNSE on the impact of accessible software in education and research",
    ],
  }
];

export default function Experience() {
  return (
    <div className="pb-24 pt-32 md:pb-36 md:pt-44">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal className="mb-16 text-center">
          <p className="eyebrow mb-5">Career</p>
          <h1 className="page-title">Experience</h1>
          <p className="mt-5 text-lg">Where I&rsquo;ve worked, most recent first.</p>
        </Reveal>

        <ol className="divide-y divide-line border-y border-line">
          {EXPERIENCES.map((exp) => (
            <li key={`${exp.name}-${exp.startDate}`}>
              <Reveal className="py-10">
                <div className="flex items-start gap-4 sm:gap-5">
                  <img
                    src={exp.image}
                    alt=""
                    className="h-12 w-12 flex-shrink-0 rounded-xl border border-line object-contain p-1.5"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <h2 className="text-xl font-semibold tracking-tight text-ink">{exp.name}</h2>
                      <p className="whitespace-nowrap text-sm text-mist">
                        {exp.startDate} – {exp.endDate}
                      </p>
                    </div>
                    <p className="mt-1 text-[15px] font-medium text-aqua-deep">{exp.position}</p>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 sm:pl-[4.25rem]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-[0.6rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-aqua" />
                      <span className="text-[15px] leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
