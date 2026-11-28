interface Props {
  size?: number;
  className?: string;
}

/** Substack mark, shaped to accept the same props as a lucide icon. */
const SubstackIcon = ({ size = 24, className }: Props) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 3h16v2.4H4V3Zm0 4.5h16v2.4H4V7.5ZM4 12h16v9l-8-4.5L4 21v-9Z" />
  </svg>
);

export default SubstackIcon;
