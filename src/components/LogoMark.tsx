export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 6 100 86" className={className} aria-hidden="true">
      <path d="M50 34V20" strokeWidth="4" strokeLinecap="round" style={{ stroke: "var(--logo-body)" }} />
      <path d="M50 22C44 11 33 11 29 17C35 23 44 25 50 22Z" style={{ fill: "var(--logo-body)" }} />
      <path d="M50 22C56 11 67 11 71 17C65 23 56 25 50 22Z" style={{ fill: "var(--logo-body)" }} />
      <path d="M12 68C12 46 29 32 50 32C71 32 88 46 88 68C88 82 73 87 50 87C27 87 12 82 12 68Z" style={{ fill: "var(--logo-body)" }} />
      <circle cx="38" cy="60" r="4.4" style={{ fill: "var(--logo-face)" }} />
      <circle cx="62" cy="60" r="4.4" style={{ fill: "var(--logo-face)" }} />
      <path d="M45 68q5 5 10 0" fill="none" strokeWidth="2.6" strokeLinecap="round" style={{ stroke: "var(--logo-face)" }} />
      <ellipse cx="29" cy="69" rx="6" ry="3.6" style={{ fill: "var(--logo-cheek)" }} />
      <ellipse cx="71" cy="69" rx="6" ry="3.6" style={{ fill: "var(--logo-cheek)" }} />
    </svg>
  );
}
