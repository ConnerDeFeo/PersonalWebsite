import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Youtube } from 'lucide-react';
import Reveal from './components/Reveal';
import SocialRow from './components/SocialRow';
import SubstackIcon from './components/SubstackIcon';
import { EMAIL, RESUME_URL, SUBSTACK_URL, YOUTUBE_URL } from './links';

const FACTS = [
  { label: 'Studying', value: 'B.S. Software Engineering, RIT' },
  { label: 'Experience', value: '2+ years of production software' },
  { label: 'Shipped for', value: 'Linde, Rochester Regional Health, Accessible Learning Labs' },
];

const SKILLS = [
  { label: 'Frontend', items: ['React', 'TypeScript', 'React Native', 'Tailwind', 'CSS'] },
  { label: 'Backend', items: ['Node.js', 'Python', 'C#', 'Java', 'Go'] },
  { label: 'AI & ML', items: ['PyTorch', 'Scikit-learn', 'LangChain'] },
  { label: 'Database', items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'RDS'] },
  { label: 'Cloud & DevOps', items: ['AWS', 'Azure', 'Docker', 'Terraform', 'Kubernetes', 'GitHub Actions'] },
];

const CHANNELS = [
  {
    name: 'Substack',
    title: 'The newsletter',
    text: 'Writing about potentially undervalued small-cap stocks.',
    cta: 'Read on Substack',
    href: SUBSTACK_URL,
    Icon: SubstackIcon,
  },
  {
    name: 'YouTube',
    title: 'The channel',
    text: 'Videos from me, in one place.',
    cta: 'Watch on YouTube',
    href: YOUTUBE_URL,
    Icon: Youtube,
  },
];

const HomePage = () => {
  const location = useLocation();

  // Scroll to a section when the navigation asks for one
  useEffect(() => {
    const target: string | undefined = location.state?.scrollTo;
    if (!target) return;
    // Wait a frame so the route's scroll-to-top has already happened
    const frame = requestAnimationFrame(() => {
      document.getElementById(target)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);

  return (
    <>
      {/* Hero */}
      <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 pb-16 pt-28 text-center">
        <Reveal className="flex flex-col items-center">
          <h1 className="text-6xl font-semibold leading-none tracking-[-0.04em] text-ink sm:text-7xl md:text-8xl">
            Conner DeFeo
          </h1>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link to="/projects" className="btn-primary">
              View my work
            </Link>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="link-arrow">
              Resume <ArrowUpRight size={16} />
            </a>
          </div>
          <SocialRow className="mt-14" />
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className="border-t border-line py-24 md:py-36">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal>
              <p className="eyebrow mb-5">About</p>
              <h2 className="section-title">Building something for investors</h2>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-lg leading-relaxed">
                I&rsquo;m a software engineering student, competitive sprinter, and investor. 
                I spend most of my freetime doing equity research and building software to save 
                myself time doing the research. I have a real love for cloud-based and containerized microservice based work.
              </p>
              <dl className="mt-10 divide-y divide-line border-y border-line">
                {FACTS.map(({ label, value }) => (
                  <div key={label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
                    <dt className="text-sm text-mist">{label}</dt>
                    <dd className="text-sm font-medium text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal className="mt-24">
            <h3 className="mb-8 text-2xl font-semibold tracking-tight text-ink">Tools I work with</h3>
            <div className="space-y-5">
              {SKILLS.map(({ label, items }) => (
                <div key={label} className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:items-center">
                  <p className="text-sm text-mist">{label}</p>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-full bg-aqua-soft px-3.5 py-1.5 text-sm text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Writing & video */}
      <section id="writing" className="scroll-mt-16 bg-cloud py-24 md:py-36">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal className="mb-14 text-center">
            <p className="eyebrow mb-5">Writing &amp; Video</p>
            <h2 className="section-title">Ideas, out loud.</h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {CHANNELS.map(({ name, title, text, cta, href, Icon }, i) => (
              <Reveal key={name} delay={i * 100}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-3xl border border-line bg-white p-8 transition duration-300 hover:-translate-y-0.5 hover:shadow-lift md:p-10"
                >
                  <span className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua-soft text-aqua-deep">
                    <Icon size={22} />
                  </span>
                  <h3 className="text-2xl font-semibold tracking-tight text-ink">{title}</h3>
                  <p className="mb-8 mt-3 flex-1 leading-relaxed">{text}</p>
                  <span className="link-arrow">
                    {cta} <ArrowUpRight size={16} />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 text-center md:py-36">
        <Reveal className="flex flex-col items-center">
          <h2 className="section-title">Let&rsquo;s talk.</h2>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-6 break-all text-xl font-medium text-aqua-deep transition-colors hover:text-aqua-dark md:text-2xl"
          >
            {EMAIL}
          </a>
          <SocialRow className="mt-10" />
        </Reveal>
      </section>
    </>
  );
};

export default HomePage;
