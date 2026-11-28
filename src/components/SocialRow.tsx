import { SOCIALS } from '../links';

const SocialRow = ({ className = '' }: { className?: string }) => (
  <ul className={`flex items-center gap-2 ${className}`}>
    {SOCIALS.map(({ label, href, Icon }) => (
      <li key={label}>
        <a
          href={href}
          {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          aria-label={label}
          title={label}
          className="flex h-10 w-10 items-center justify-center rounded-full text-mist transition-colors duration-200 hover:bg-aqua-soft hover:text-aqua-deep"
        >
          <Icon size={19} />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialRow;
