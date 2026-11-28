import { ArrowUpRight } from 'lucide-react';
import Reveal from './components/Reveal';

interface Project {
  name: string;
  description: string;
  image: string;
  technologies: string[];
  link?: string;
}

export const PROJECTS: Project[] = [
  {
    name: "Snowball",
    description: "AI value-investing research tool. Grades public companies across 14 fundamentals categories by reading their SEC filings with LLM sub-agents.",
    image: "/Snowball.png",
    technologies: ["React (TS)", "Golang", "Python", "Docker", "Kubernetes", "Terraform", "AWS", "Bedrock", "DynamoDB", "EC2"],
  },
  {
    name: "PeakFlow",
    description: "AI phone receptionist for roofing contractors that catches missed calls and books appointments. Dual-LLM architecture handles live conversation while a background model extracts structured job data into DynamoDB.",
    image: "/PeakFlowLogo.png",
    technologies: ["React (TS)", "FastAPI", "Terraform", "xAI Grok", "Twilio", "AWS", "EC2", "SES", "Lambda", "DynamoDB"],
    link: "https://peakflow.connerdefeo.com",
  },
  {
    name: "FinDiff",
    description: "AI-powered SEC 10-K analysis tool. Parses and chunks filings to prevent context loss, caches per-section summaries in S3, and serves pre-processed data on repeat queries — improving accuracy, latency, and cost.",
    image: "/FinDiffLogo.jpg",
    technologies: ["React (TS)", "Python", "Terraform", "AWS", "DynamoDB", "Lambda", "S3", "Bedrock", "IAM", "Cognito"],
    link: "https://findiff.com",
  },
  {
    name: "TrackMe",
    description: "Mobile app replacing paper and email logs for a track coach. Structured in-app submissions feed a centralized dashboard, increasing recorded practice data by ~600% and grew to 20 DAUs.",
    image: "/TrackMeLogo.png",
    technologies: ["React Native", "Expo", "Python", "Terraform", "PostgreSQL", "Docker", "AWS", "RDS", "Lambda"],
  },
  {
    name: "Kaizen Habits",
    description: "Habit tracking web app with streak tracking, progress history, friend accountability, and AI-generated recommendations based on user behavior.",
    image: "/KaizenHabits.png",
    technologies: ["React (TS)", "C# ASP.NET", "Docker", "MongoDB", "AWS", "EC2"],
  },
];

export default function Projects() {
  return (
    <div className="pb-24 pt-32 md:pb-36 md:pt-44">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="mb-16 text-center">
          <p className="eyebrow mb-5">Work</p>
          <h1 className="page-title">Projects</h1>
          <p className="mt-5 text-lg">Things I&rsquo;ve designed, built, and shipped.</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.name} delay={(index % 2) * 100}>
              <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
                <div className="flex h-52 items-center justify-center bg-cloud p-10">
                  <img
                    src={project.image}
                    alt={`${project.name} logo`}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h2 className="text-2xl font-semibold tracking-tight text-ink">{project.name}</h2>
                    {project.link && (
                      <span className="rounded-full bg-aqua-soft px-3 py-1 text-xs font-medium text-aqua-deep">
                        Live
                      </span>
                    )}
                  </div>
                  <p className="flex-1 text-[15px] leading-relaxed">{project.description}</p>
                  <p className="mt-6 text-[13px] leading-relaxed text-mist">
                    {project.technologies.join(' · ')}
                  </p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name}`}
                      className="link-arrow mt-6 self-start"
                    >
                      Visit <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
